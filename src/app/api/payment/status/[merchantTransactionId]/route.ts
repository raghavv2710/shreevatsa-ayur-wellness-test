import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: { merchantTransactionId: string } }
) {
  try {
    const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    const merchantOrderId = searchParams.get('merchantOrderId');
    
    console.log("📩 PhonePe Callback Received:", {code, merchantOrderId});

    // The redirect from PhonePe for v2 is a GET request with query params
    // But the old POST handler is kept for potential legacy callbacks.
    // This logic handles both GET and POST callbacks to be safe.
    
    let paymentCode: string | null = null;
    let orderId: string | null = null;
    
    if (request.method === 'POST') {
        const formData = await request.formData();
        const responseData = Object.fromEntries(formData.entries());
        paymentCode = (responseData.code || responseData.responseCode) as string;
        orderId = params.merchantTransactionId;
    } else { // GET request
        paymentCode = code;
        orderId = merchantOrderId;
    }

    if (paymentCode === "SUCCESS" || paymentCode === "PAYMENT_SUCCESS") {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=success&orderId=${orderId}`,
        302
      );
    } else if (paymentCode === "PAYMENT_PENDING") {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=pending&orderId=${orderId}`,
        302
      );
    } else {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=failure&orderId=${orderId}`,
        302
      );
    }
  } catch (error: any) {
    console.error("❌ Callback Error:", error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_BASE_URL}/checkout?status=error`,
      302
    );
  }
}

export async function GET(
  request: Request,
  { params }: { params: { merchantTransactionId: string } }
) {
  try {
    const {
      PHONEPE_CLIENT_ID,
      PHONEPE_CLIENT_SECRET,
      PHONEPE_CLIENT_VERSION,
      PHONEPE_HOST_URL,
    } = process.env;

     if (!PHONEPE_CLIENT_ID || !PHONEPE_CLIENT_SECRET || !PHONEPE_CLIENT_VERSION || !PHONEPE_HOST_URL) {
      throw new Error("Missing PhonePe credentials in .env file");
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
      cache: 'no-store'
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok) {
        throw new Error(`Failed to get auth token: ${JSON.stringify(tokenData)}`);
    }
    const accessToken = tokenData.access_token;

    const statusUrl = `${PHONEPE_HOST_URL}/checkout/v2/order/${params.merchantTransactionId}/status`;
    const statusRes = await fetch(statusUrl, {
      method: "GET",
      headers: {
        Authorization: `O-Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    const statusData = await statusRes.json();
    console.log("📊 Payment Status (v2):", statusData);

    return NextResponse.json({
      success: true,
      data: statusData,
    });
  } catch (error: any) {
    console.error("❌ Status Check Error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
