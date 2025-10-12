import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

interface PaymentRequestBody {
  amount: number;
}

export async function POST(request: Request) {
  try {
    const { amount } = (await request.json()) as PaymentRequestBody;

    // Validate environment variables
    if (
      !process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID ||
      !process.env.PHONEPE_SALT_KEY ||
      !process.env.PHONEPE_SALT_INDEX ||
      !process.env.PHONEPE_HOST_URL ||
      !process.env.NEXT_PUBLIC_APP_BASE_URL
    ) {
      console.error('Missing PhonePe environment variables.');
      return NextResponse.json(
        { message: 'Server configuration error. Contact admin.' },
        { status: 500 }
      );
    }

    const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID;
    const saltKey = process.env.PHONEPE_SALT_KEY;
    const saltIndex = parseInt(process.env.PHONEPE_SALT_INDEX as string, 10);
    const phonepeHostUrl = process.env.PHONEPE_HOST_URL;
    const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;

    const merchantTransactionId = uuidv4();

    // Construct data as per PhonePe docs (sandbox)
    const data = {
      merchantId: merchantId,
      merchantTransactionId: merchantTransactionId,
      merchantUserId: `MUID-${uuidv4()}`,
      amount: amount,
      redirectUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      redirectMode: 'POST',
      callbackUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      mobileNumber: '9999999999',
      paymentInstrument: {
        type: 'PAY_PAGE'
      }
    };

    const payload = JSON.stringify(data);
    const payloadBase64 = Buffer.from(payload).toString('base64');

    // Hashing as required by PhonePe (base64 payload + path + saltKey)
    const stringToHash = `${payloadBase64}/pg/v1/pay${saltKey}`;
    const hash = crypto.createHash('sha256').update(stringToHash).digest('hex');
    const xVerify = `${hash}###${saltIndex}`;

    // POST to PhonePe
    const response = await fetch(`${phonepeHostUrl}/pg/v1/pay`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-VERIFY': xVerify,
        'X-MERCHANT-ID': merchantId
      },
      // some PhonePe docs expect { request: base64Payload } shape
      body: JSON.stringify({ request: payloadBase64 })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('PhonePe API Error:', errorText);
      return NextResponse.json({ message: 'Failed to initiate payment.', error: errorText }, { status: response.status });
    }

    const responseData = await response.json();
    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Initiate Payment Error:', error);
    return NextResponse.json({ message: 'Failed to process payment initiation.', error: error.message }, { status: 500 });
  }
}
