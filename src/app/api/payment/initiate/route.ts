import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { cartItems, shippingInfo } = await request.json();

    const {
      PHONEPE_CLIENT_ID,
      PHONEPE_CLIENT_SECRET,
      PHONEPE_HOST_URL,
      NEXT_PUBLIC_APP_BASE_URL,
    } = process.env;

    if (!PHONEPE_CLIENT_ID || !PHONEPE_CLIENT_SECRET || !PHONEPE_HOST_URL) {
      throw new Error("Missing PhonePe credentials in .env file");
    }

    const merchantTransactionId = `MT-${uuidv4().replace(/-/g, "").slice(0, 29)}`;

    const subtotal = cartItems.reduce(
      (acc: number, item: any) => acc + item.price * item.quantity,
      0
    );
    const shippingCost = subtotal > 500 ? 0 : 50;
    const totalAmount = subtotal + shippingCost;
    const amountInPaise = Math.round(totalAmount * 100);

    // ✅ Create payment payload
    const payload = {
      merchantId: PHONEPE_CLIENT_ID,
      merchantTransactionId,
      amount: amountInPaise,
      redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`,
      redirectMode: "POST",
      callbackUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`,
      paymentInstrument: {
        type: "PAY_PAGE",
      },
    };

    // ✅ Encode payload in Base64
    const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64");

    // ✅ Generate X-VERIFY hash using SHA256
    const hashString = payloadBase64 + "/pg/v1/pay" + PHONEPE_CLIENT_SECRET;
    const sha256Hash = crypto.createHash("sha256").update(hashString).digest("hex");
    const xVerify = sha256Hash + "###1"; // 1 = salt index or version

    // ✅ Make API call
    const response = await fetch(`${PHONEPE_HOST_URL}/pg/v1/pay`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        "X-VERIFY": xVerify,
        "X-CALLBACK-URL": `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`,
      },
      body: JSON.stringify({ request: payloadBase64 }),
    });

    const data = await response.json();
    console.log("📦 PhonePe API Response:", data);

    if (!data.success) {
      throw new Error(data.message || "PhonePe request failed");
    }

    const redirectUrl =
      data?.data?.instrumentResponse?.redirectInfo?.url ||
      data?.data?.redirectUrl ||
      null;

    if (!redirectUrl) {
      throw new Error("No redirect URL found in PhonePe response");
    }

    return NextResponse.json({
      success: true,
      message: "Payment initiated successfully",
      data: {
        paymentUrl: redirectUrl,
        merchantTransactionId,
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
