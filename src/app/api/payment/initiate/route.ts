
// src/app/api/payment/initiate/route.ts
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import crypto from "crypto";
import { products as allProducts } from "@/lib/products";
import type { CartItem } from "@/lib/types";

/**
 * Simple in-memory token cache for server instances.
 * Note: In serverless environments this may not persist between invocations.
 * For long-running servers, this avoids hitting the Auth endpoint on every request.
 */
let cachedToken: { token: string; expiresAt?: number } | null = null;

async function getPhonePeAuthToken() {
  const {
    PHONEPE_CLIENT_ID,
    PHONEPE_CLIENT_SECRET,
    PHONEPE_CLIENT_VERSION,
    PHONEPE_HOST_URL,
  } = process.env;

  if (!PHONEPE_CLIENT_ID || !PHONEPE_CLIENT_SECRET || !PHONEPE_CLIENT_VERSION || !PHONEPE_HOST_URL) {
    throw new Error("Missing PhonePe OAuth credentials (PHONEPE_CLIENT_{ID,SECRET,VERSION,HOST_URL}) in .env");
  }

  // If cached and still valid, return it (with a 60-second buffer).
  if (cachedToken?.token && cachedToken.expiresAt && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.token;
  }
  
  // Explicitly use the correct endpoint from the documentation
  const tokenUrl = `${PHONEPE_HOST_URL.replace(/\/$/, "")}/v1/oauth/token`;
  console.log("🔍 Requesting PhonePe token from:", tokenUrl);
  
  const tokenRes = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: PHONEPE_CLIENT_ID,
      client_secret: PHONEPE_CLIENT_SECRET,
      client_version: PHONEPE_CLIENT_VERSION,
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  });

  const tokenData = await tokenRes.json();

  const accessToken =
    tokenData?.access_token ||
    tokenData?.data?.access_token ||
    tokenData?.accessToken ||
    tokenData?.data?.accessToken;

  if (!tokenRes.ok || !accessToken) {
    console.log("PhonePe token raw response:", tokenData);
    console.error("PhonePe token error response:", tokenData);
    throw new Error("Failed to obtain PhonePe auth token");
  }

  const expiresAt =
    tokenData?.expires_at
      ? Number(tokenData.expires_at) * 1000
      : tokenData?.data?.expires_at
      ? Number(tokenData.data.expires_at) * 1000
      : Date.now() + 23 * 60 * 60 * 1000;

  cachedToken = { token: accessToken, expiresAt };
  return accessToken;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartItems, shippingInfo } = body as { cartItems: Omit<CartItem, 'price'>[]; shippingInfo?: any };

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json({ success: false, message: "Cart is empty or invalid" }, { status: 400 });
    }

    // Validate base URL exists (used in redirect)
    const NEXT_PUBLIC_APP_BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL;
    if (!NEXT_PUBLIC_APP_BASE_URL) {
      return NextResponse.json({ success: false, message: "NEXT_PUBLIC_APP_BASE_URL is not configured" }, { status: 500 });
    }

    // Recompute amount server-side from product catalog (prevent client tampering)
    const subtotal = cartItems.reduce((acc: number, it: Omit<CartItem, 'price'>) => {
      const product = allProducts.find((p) => p.id === it.productId);
      if (!product) {
        // This case should be rare but is important for security
        console.warn(`Attempted checkout with invalid productId: ${it.productId}`);
        throw new Error(`Product ${it.productId} not found`);
      }
      return acc + product.price * it.quantity;
    }, 0);

    const shippingCost = subtotal > 500 ? 0 : 50;
    const total = subtotal + shippingCost;
    const amountInPaise = Math.round(total * 100); // PhonePe expects paise

    // Generate merchantOrderId (unique, <=63 chars)
    const merchantOrderId = `MO-${uuidv4().replace(/-/g, "").slice(0, 28)}`;

    // Create payload according to PhonePe v2 API (Standard Checkout)
    const payload = {
      merchantOrderId,
      amount: amountInPaise,
      expireAfter: 900, // 15 minutes (adjust as needed)
      metaInfo: {
        udf1: shippingInfo?.name ?? "",
        udf2: shippingInfo?.email ?? "",
      },
      paymentFlow: {
        type: "PG_CHECKOUT",
        merchantUrls: {
          // PhonePe will redirect here after payment completion (GET with query params)
          redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantOrderId}`,
        },
      },
    };

    const authToken = await getPhonePeAuthToken();

    const PHONEPE_HOST_URL = process.env.PHONEPE_HOST_URL!;
    const url = `${PHONEPE_HOST_URL.replace(/\/$/, "")}/checkout/v2/pay`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `O-Bearer ${authToken}`,
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("PhonePe create payment error:", { status: res.status, data });
      return NextResponse.json({ success: false, message: data?.message || "PhonePe returned an error" }, { status: res.status });
    }

    // Expect redirectUrl in response; do NOT modify it.
    if (!data?.redirectUrl) {
      console.error("PhonePe response missing redirectUrl:", data);
      return NextResponse.json({ success: false, message: "PhonePe response missing redirectUrl" }, { status: 500 });
    }

    // Optionally: persist order locally (merchantOrderId -> cart & shipping) for reconciliation (recommended)
    // TODO: save order in DB

    return NextResponse.json({
      success: true,
      data: {
        merchantOrderId,
        redirectUrl: data.redirectUrl,
        raw: data, // raw response from PhonePe for debugging
      },
    });
  } catch (err: any) {
    console.error("Initiate payment error:", err);
    return NextResponse.json({ success: false, message: err.message || "Server error" }, { status: 500 });
  }
}
