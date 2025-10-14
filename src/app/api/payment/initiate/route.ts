
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import type { CartItem } from '@/lib/types';

interface PaymentRequestBody {
  cartItems: Omit<CartItem, 'product'>[];
  shippingInfo: any;
}

export async function POST(request: Request) {
  try {
    const { cartItems, shippingInfo } = (await request.json()) as PaymentRequestBody;

    const requiredEnvVars = [
      'PHONEPE_CLIENT_ID',
      'PHONEPE_CLIENT_SECRET',
      'PHONEPE_CLIENT_VERSION',
      'PHONEPE_HOST_URL',
      'NEXT_PUBLIC_APP_BASE_URL',
    ];

    const missing = requiredEnvVars.filter((v) => !process.env[v]);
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
      NEXT_PUBLIC_APP_BASE_URL,
    } = process.env;

    // Step 1: Get OAuth token
    const tokenResponse = await fetch(`${PHONEPE_HOST_URL}/v1/oauth/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: PHONEPE_CLIENT_ID!,
        client_secret: PHONEPE_CLIENT_SECRET!,
        client_version: PHONEPE_CLIENT_VERSION!,
        grant_type: 'client_credentials',
      }),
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
    const merchantOrderId = `MT-${uuidv4().slice(0, 29)}`;

    let subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = subtotal > 500 ? 0 : 50;
    const totalAmount = subtotal + shippingCost;
    const amountInPaise = Math.round(totalAmount * 100);

    // Step 2: Initiate Payment
    const paymentPayload = {
      merchantOrderId: merchantOrderId,
      amount: amountInPaise,
      merchantUserId: `MUID-${uuidv4()}`,
      redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/checkout?status=success&orderId=${merchantOrderId}`, // User returns here
      callbackUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantOrderId}`, // Server-to-server callback
      redirectMode: 'POST', 
      mobileNumber: shippingInfo.phone, // Added mandatory mobile number
      paymentInstrument: {
          type: "PAY_PAGE"
      }
    };

    const paymentResponse = await fetch(`${PHONEPE_HOST_URL}/checkout/v2/pay`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentPayload),
    });

    const responseData = await paymentResponse.json();
    console.log('📦 PhonePe Payment API Response:', responseData);

    if (!paymentResponse.ok || !responseData.success) {
      const errMsg = responseData.message || 'PhonePe payment initiation failed.';
      // Give a more specific error for bad requests
      const finalMessage = paymentResponse.status === 400 ? `Bad Request: ${errMsg}` : `PhonePe Error: ${errMsg}`;
      return NextResponse.json(
        { success: false, message: finalMessage, data: responseData },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment initiation successful.',
      data: responseData.data,
    });

  } catch (error: any) {
    console.error('❌ Payment API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Unexpected payment error.' },
      { status: 500 }
    );
  }
}
