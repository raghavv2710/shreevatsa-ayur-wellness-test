
// src/app/api/payment/status/[merchantTransactionId]/route.ts
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { merchantTransactionId: string } }
) {
  try {
    const { PHONEPE_CLIENT_ID, PHONEPE_CLIENT_SECRET, PHONEPE_CLIENT_VERSION, PHONEPE_HOST_URL } = process.env;
    if (!PHONEPE_CLIENT_ID || !PHONEPE_CLIENT_SECRET || !PHONEPE_CLIENT_VERSION || !PHONEPE_HOST_URL) {
      throw new Error("Missing PhonePe credentials in .env");
    }

    // Get auth token (inline minimal implementation to keep file self-contained)
    const tokenRes = await fetch(`${PHONEPE_HOST_URL.replace(/\/$/, "")}/v1/oauth/token`, {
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
    if (!tokenRes.ok || !tokenData?.access_token) {
      throw new Error(`Failed to get auth token: ${JSON.stringify(tokenData)}`);
    }

    const accessToken = tokenData.access_token;
    const statusUrl = `${PHONEPE_HOST_URL.replace(/\/$/, "")}/checkout/v2/order/${params.merchantTransactionId}/status?details=false`;

    const statusRes = await fetch(statusUrl, {
      method: "GET",
      headers: {
        Authorization: `O-Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const statusData = await statusRes.json();

    // If this GET was triggered via redirect after payment, the browser expects redirect; however
    // our checkout's redirectUrl is set to this endpoint, which can be used to both redirect and return JSON.
    // If the request contains query params like ?merchantOrderId=&code=SUCCESS we redirect to frontend.
    try {
      const url = new URL(request.url);
      const code = url.searchParams.get("code") || url.searchParams.get("responseCode");
      const merchantOrderId = url.searchParams.get("merchantOrderId") || params.merchantTransactionId;
      const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;
      if (code && appBaseUrl) {
        // Map PhonePe codes to friendly statuses (these code strings vary, rely on payload.state in webhooks/status)
        if (code.toUpperCase().includes("SUCCESS")) {
          return NextResponse.redirect(`${appBaseUrl}/checkout?status=success&orderId=${merchantOrderId}`, 302);
        } else if (code.toUpperCase().includes("PENDING")) {
          return NextResponse.redirect(`${appBaseUrl}/checkout?status=pending&orderId=${merchantOrderId}`, 302);
        } else {
          return NextResponse.redirect(`${appBaseUrl}/checkout?status=failure&orderId=${merchantOrderId}`, 302);
        }
      }
    } catch (e) {
      // ignore; continue to return JSON
    }

    return NextResponse.json({ success: true, data: statusData });
  } catch (error: any) {
    console.error("Status check error:", error);
    return NextResponse.json({ success: false, message: error.message || "Failed to fetch status" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: { merchantTransactionId: string } }
) {
  // Keep POST for compatibility (PhonePe may POST to the redirectUrl in some setups).
  return GET(request, { params });
}
