
import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { products as allProducts } from "@/lib/products"; // Import the authoritative product list
import type { CartItem } from "@/lib/types";

async function getPhonePeAuthToken() {
  const {
    PHONEPE_CLIENT_ID,
    PHONEPE_CLIENT_SECRET,
    PHONEPE_CLIENT_VERSION,
    PHONEPE_HOST_URL,
  } = process.env;

  if (!PHONEPE_CLIENT_ID || !PHONEPE_CLIENT_SECRET || !PHONEPE_CLIENT_VERSION || !PHONEPE_HOST_URL) {
    throw new Error("Missing PhonePe OAuth credentials in .env file");
  }

  const tokenRes = await fetch(`${PHONEPE_HOST_URL}/v1/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: PHONEPE_CLIENT_ID!,
      client_secret: PHONEPE_CLIENT_SECRET!,
      client_version: PHONEPE_CLIENT_VERSION!,
      grant_type: "client_credentials",
    }),
    cache: 'no-store' // Ensure we get a fresh token if needed
  });

  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.access_token) {
    console.error("❌ PhonePe Auth Token Error:", tokenData);
    throw new Error("Failed to generate PhonePe authorization token.");
  }

  return tokenData.access_token;
}

export async function POST(request: Request) {
  try {
    const { cartItems, shippingInfo } = await request.json();

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      throw new Error("Invalid or empty cart items provided.");
    }
     const { NEXT_PUBLIC_APP_BASE_URL } = process.env;

    if (!NEXT_PUBLIC_APP_BASE_URL) {
        throw new Error("Missing NEXT_PUBLIC_APP_BASE_URL in .env file");
    }

    const authToken = await getPhonePeAuthToken();

    const merchantTransactionId = `MT-${uuidv4().replace(/-/g, "").slice(0, 29)}`;

    // --- ✅ Server-Side Price Calculation ---
    const subtotal = cartItems.reduce((acc: number, item: CartItem) => {
      const product = allProducts.find(p => p.id === item.productId);
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found.`);
      }
      return acc + product.price * item.quantity;
    }, 0);

    const shippingCost = subtotal > 500 ? 0 : 50;
    const totalAmount = subtotal + shippingCost;
    const amountInPaise = Math.round(totalAmount * 100);

    // ✅ Create payment payload for v2 API
    const payload = {
      merchantOrderId: merchantTransactionId,
      amount: amountInPaise,
      expireAfter: 900, // 15 minutes
      paymentFlow: {
        type: "PG_CHECKOUT",
        merchantUrls: {
            redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`
        }
      }
    };
    
    // ✅ Make API call to v2 endpoint
    const response = await fetch(`${process.env.PHONEPE_HOST_URL}/checkout/v2/pay`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `O-Bearer ${authToken}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log("📦 PhonePe API Response (v2):", data);

    if (data.orderId === undefined) {
      throw new Error(data.message || "PhonePe request failed: " + JSON.stringify(data));
    }

    const redirectUrl = data.redirectUrl;

    if (!redirectUrl) {
      throw new Error("No redirect URL found in PhonePe v2 response");
    }

    return NextResponse.json({
      success: true,
      message: "Payment initiated successfully",
      data: {
        paymentUrl: redirectUrl,
        merchantTransactionId,
        redirectUrl // Return the v2 redirect URL
      },
    });
  } catch (error: any) {
    console.error("❌ Payment API Error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
