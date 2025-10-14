import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';
import type { CartItem } from '@/lib/types';

interface PaymentRequestBody {
  cartItems: Omit<CartItem, 'product'>[];
  shippingInfo: any;
}

export async function POST(request: Request) {
  try {
    const { cartItems, shippingInfo } = (await request.json()) as PaymentRequestBody;

    const requiredEnvVars = [
      'NEXT_PUBLIC_PHONEPE_MERCHANT_ID',
      'PHONEPE_SALT_KEY',
      'PHONEPE_SALT_INDEX',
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

    // Clean env vars (remove any quotes accidentally added)
    const NEXT_PUBLIC_PHONEPE_MERCHANT_ID = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID!.replace(/['"]/g, '');
    const PHONEPE_SALT_KEY = process.env.PHONEPE_SALT_KEY!.replace(/['"]/g, '');
    const PHONEPE_SALT_INDEX = process.env.PHONEPE_SALT_INDEX!.replace(/['"]/g, '');
    const PHONEPE_HOST_URL = process.env.PHONEPE_HOST_URL!.replace(/['"]/g, '');
    const NEXT_PUBLIC_APP_BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL!.replace(/['"]/g, '');

    // Step 1: Calculate total amount
    let totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = totalAmount > 500 ? 0 : 50;
    totalAmount += shippingCost;
    const amountInPaise = Math.round(totalAmount * 100);

    const merchantTransactionId = `MT-${uuidv4().slice(0, 29)}`;

    // Step 2: Create the payload
    const payload = {
      merchantId: NEXT_PUBLIC_PHONEPE_MERCHANT_ID,
      merchantTransactionId,
      merchantUserId: `MUID-${uuidv4()}`,
      amount: amountInPaise,
      redirectUrl: `${NEXT_PUBLIC_APP_BASE_URL}/checkout?status=success&orderId=${merchantTransactionId}`,
      redirectMode: 'POST',
      callbackUrl: `${NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`,
      mobileNumber: shippingInfo.phone,
      paymentInstrument: {
        type: 'PAY_PAGE',
      },
    };

    // Step 3: Encode + sign the payload
    const base64Payload = Buffer.from(JSON.stringify(payload)).toString('base64');
    const path = '/pg/v1/pay';
    const checksum = crypto
      .createHash('sha256')
      .update(base64Payload + path + PHONEPE_SALT_KEY)
      .digest('hex');

    const xVerify = `${checksum}###${PHONEPE_SALT_INDEX}`;

    // Step 4: Call PhonePe API
    const response = await fetch(`${PHONEPE_HOST_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-VERIFY': xVerify,
        'X-MERCHANT-ID': NEXT_PUBLIC_PHONEPE_MERCHANT_ID, // ✅ Add this line
      },
      body: JSON.stringify({ request: base64Payload }),
    });

    const result = await response.json();
    console.log('📦 PhonePe Payment API Response:', JSON.stringify(result, null, 2));

    // Step 5: Handle errors
    if (!response.ok || !result.success) {
      const errMsg = result.message || 'PhonePe payment initiation failed.';
      console.error('❌ PhonePe Error:', errMsg);
      return NextResponse.json(
        { success: false, message: `PhonePe Error: ${errMsg}`, data: result },
        { status: 502 }
      );
    }

    // Step 6: Success
    return NextResponse.json({
      success: true,
      message: 'Payment initiation successful.',
      data: result.data,
    });
  } catch (error: any) {
    console.error('❌ Payment API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Unexpected payment error.' },
      { status: 500 }
    );
  }
}
