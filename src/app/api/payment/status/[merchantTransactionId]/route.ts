import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: { merchantTransactionId: string } }
) {
  try {
    const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;
    const formData = await request.formData();
    const responseData = Object.fromEntries(formData.entries());
    console.log("📩 PhonePe Callback Received:", responseData);

    const paymentCode = responseData.code || responseData.responseCode;

    if (paymentCode === "SUCCESS" || paymentCode === "PAYMENT_SUCCESS") {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=success&orderId=${params.merchantTransactionId}`,
        302
      );
    } else if (paymentCode === "PAYMENT_PENDING") {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=pending&orderId=${params.merchantTransactionId}`,
        302
      );
    } else {
      return NextResponse.redirect(
        `${appBaseUrl}/checkout?status=failure&orderId=${params.merchantTransactionId}`,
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

    const tokenRes = await fetch(`${PHONEPE_HOST_URL}/v1/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: PHONEPE_CLIENT_ID!,
        client_secret: PHONEPE_CLIENT_SECRET!,
        client_version: PHONEPE_CLIENT_VERSION!,
        grant_type: "client_credentials",
      }),
    });

    const tokenData = await tokenRes.json();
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
    console.log("📊 Payment Status:", statusData);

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
