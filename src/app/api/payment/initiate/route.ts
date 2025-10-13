
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

interface PaymentRequestBody {
  amount: number;
}

export async function POST(request: Request) {
  try {
    const { amount } = (await request.json()) as PaymentRequestBody;

    // ✅ Validate environment variables
    const requiredEnvVars = [
      'PHONEPE_CLIENT_ID',
      'PHONEPE_CLIENT_SECRET',
      'PHONEPE_CLIENT_VERSION',
      'PHONEPE_HOST_URL',
      'NEXT_PUBLIC_APP_BASE_URL'
    ];

    const missing = requiredEnvVars.filter(v => !process.env[v]);
    if (missing.length > 0) {
      console.error(`❌ Missing ENV vars: ${missing.join(', ')}`);
      return NextResponse.json(
        { success: false, message: 'Server configuration error.' },
        { status: 500 }
      );
    }

    const {
      PHONEPE_CLIENT_ID,
      PHONEPE_CLIENT_SECRET,
      PHONEPE_CLIENT_VERSION,
      PHONEPE_HOST_URL,
      NEXT_PUBLIC_APP_BASE_URL
    } = process.env;

    // ✅ Step 1: Get OAuth token
    const tokenResponse = await fetch(`${PHONEPE_HOST_URL}/v1/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: PHONEPE_CLIENT_ID!,
        client_secret: PHONEPE_CLIENT_SECRET!,
        client_version: PHONEPE_CLIENT_VERSION!,
        grant_type: 'client_credentials'
      })
    });

    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error('❌ OAuth Token Error:', tokenData);
      return NextResponse.json(
        { success: false, message: 'Failed to obtain PhonePe access token.', data: tokenData },
        { status: 502 }
      );
    }

    const accessToken = tokenData.access_token;
    const merchantOrderId = uuidv4();

    // ✅ Step 2: Initiate Payment
    const paymentPayload = {
      merchantOrderId,
      amount, // amount in paise
      merchantUserId: `USER-${uuidv4()}`,
      callbackUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantOrderId}`,
      redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/checkout?status=pending&orderId=${merchantOrderId}`, // Redirect user to a pending page
      redirectMode: 'POST'
    };

    const paymentResponse = await fetch(`${PHONEPE_HOST_URL}/checkout/v2/pay`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(paymentPayload)
    });

    const responseData = await paymentResponse.json();
    console.log('📦 PhonePe Payment API Response:', responseData);

    if (!paymentResponse.ok || !responseData.success) {
      const errMsg = responseData.message || 'PhonePe payment initiation failed.';
      return NextResponse.json(
        { success: false, message: `PhonePe Error: ${errMsg}`, data: responseData },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment initiation successful.',
      data: responseData.data
    });
  } catch (error: any) {
    console.error('❌ Payment API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Unexpected payment error.' },
      { status: 500 }
    );
  }
}
