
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
    const requiredEnvVars = [
      'NEXT_PUBLIC_PHONEPE_MERCHANT_ID',
      'PHONEPE_SALT_KEY',
      'PHONEPE_SALT_INDEX',
      'PHONEPE_HOST_URL',
      'NEXT_PUBLIC_APP_BASE_URL'
    ];

    const missingVars = requiredEnvVars.filter(v => !process.env[v]);
    if (missingVars.length > 0) {
      console.error(`Missing PhonePe environment variables: ${missingVars.join(', ')}`);
      return NextResponse.json(
        { message: 'Server configuration error. Contact admin.' },
        { status: 500 }
      );
    }

    const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID!;
    const saltKey = process.env.PHONEPE_SALT_KEY!;
    const saltIndex = parseInt(process.env.PHONEPE_SALT_INDEX!, 10);
    const phonepeHostUrl = process.env.PHONEPE_HOST_URL!;
    const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL!;

    const merchantTransactionId = uuidv4();

    // Construct data as per PhonePe docs
    const data = {
      merchantId: merchantId,
      merchantTransactionId: merchantTransactionId,
      merchantUserId: `MUID-${uuidv4()}`,
      amount: amount, // Amount is in paise
      redirectUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      redirectMode: 'POST',
      callbackUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      mobileNumber: '9999999999', // A dummy number, as per sandbox requirements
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
      body: JSON.stringify({ request: payloadBase64 })
    });

    const responseData = await response.json();

    if (!response.ok || !responseData.success) {
      console.error('PhonePe API Error Response:', responseData);
      // Forward the specific error message from PhonePe
      return NextResponse.json(
        { message: `PhonePe Error: ${responseData.message}`, error: responseData },
        { status: 502 } // Bad Gateway, as we got an invalid response from upstream
      );
    }

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Initiate Payment Error:', error);
    return NextResponse.json({ message: 'Failed to process payment initiation.', error: error.message }, { status: 500 });
  }
}
