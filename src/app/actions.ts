
'use server';

import { products as allProducts } from '@/lib/products';
import type { CartItem, CheckoutFormData } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import sha256 from 'crypto-js/sha256';

export async function processCheckout(cartItems: CartItem[], shippingInfo: CheckoutFormData) {
  const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID;
  const saltKey = process.env.PHONEPE_SALT_KEY;
  const saltIndex = process.env.PHONEPE_SALT_INDEX;
  const phonepeHostUrl = process.env.PHONEPE_HOST_URL;

  if (!merchantId || !saltKey || !saltIndex || !phonepeHostUrl) {
    console.error('PhonePe environment variables are not set.');
    throw new Error('Server configuration error: Payment gateway details are missing.');
  }

  // 1. Calculate the total amount on the server
  let total = 0;
  for (const item of cartItems) {
    const product = allProducts.find(p => p.id === item.product.id);
    if (!product) {
      throw new Error(`Product with ID ${item.product.id} not found.`);
    }
    total += product.price * item.quantity;
  }
  const amountInPaise = Math.round(total * 100);
  const merchantTransactionId = `MT-${uuidv4()}`;

  // 2. Prepare the payload for PhonePe
  const paymentPayload = {
    merchantId: merchantId,
    merchantTransactionId: merchantTransactionId,
    merchantUserId: `MUID-${uuidv4()}`,
    amount: amountInPaise,
    redirectUrl: `${process.env.NEXT_PUBLIC_APP_BASE_URL}/checkout?status=success&orderId=${merchantTransactionId}`,
    redirectMode: 'POST',
    callbackUrl: `${process.env.NEXT_PUBLIC_APP_BASE_URL}/api/payment/status/${merchantTransactionId}`,
    mobileNumber: shippingInfo.phone,
    paymentInstrument: {
      type: 'PAY_PAGE',
    },
  };

  // 3. Create the X-VERIFY signature
  const payloadString = JSON.stringify(paymentPayload);
  const base64Payload = Buffer.from(payloadString).toString('base64');
  const stringToHash = `${base64Payload}/pg/v1/pay${saltKey}`;
  const sha256Hash = sha256(stringToHash).toString();
  const xVerify = `${sha256Hash}###${saltIndex}`;

  // 4. Make the API call to PhonePe
  const response = await fetch(`${phonepeHostUrl}/pg/v1/pay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-VERIFY': xVerify,
    },
    body: JSON.stringify({ request: base64Payload }),
  });

  const responseData = await response.json();

  if (!response.ok || !responseData.success) {
    console.error('PhonePe API Error:', responseData);
    throw new Error(responseData.message || 'Payment initiation failed.');
  }

  return {
    success: true,
    redirectUrl: responseData.data.instrumentResponse.redirectInfo.url,
  };
}
