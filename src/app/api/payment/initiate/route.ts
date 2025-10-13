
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
      console.error(`❌ Missing PhonePe environment variables: ${missingVars.join(', ')}`);
      return NextResponse.json(
        { success: false, message: 'Server configuration error. Contact admin.' },
        { status: 500 }
      );
    }

    const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID!;
    const saltKey = process.env.PHONEPE_SALT_KEY!;
    const saltIndex = parseInt(process.env.PHONEPE_SALT_INDEX!, 10);
    const phonepeHostUrl = process.env.PHONEPE_HOST_URL!;
    const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL!;

    const merchantTransactionId = uuidv4();

    const data = {
      merchantId,
      merchantTransactionId,
      merchantUserId: `MUID-${uuidv4()}`,
      amount, // Amount in paise
      redirectUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      redirectMode: 'POST',
      callbackUrl: `${appBaseUrl}/api/payment/status/${merchantTransactionId}`,
      mobileNumber: '9999999999', // A dummy number, as per PhonePe's sandbox guidelines
      paymentInstrument: {
        type: 'PAY_PAGE'
      }
    };

    const payload = JSON.stringify(data);
    const payloadBase64 = Buffer.from(payload).toString('base64');
    
    const stringToHash = payloadBase64 + '/pg/v1/pay' + saltKey;
    const sha256 = crypto.createHash('sha256').update(stringToHash).digest('hex');
    const xVerify = sha256 + '###' + saltIndex;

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
    console.log('📦 PhonePe API Response:', responseData);

    if (!response.ok || !responseData.success) {
      const errorMessage = responseData.message || responseData.code || 'Unknown error from PhonePe.';
      return NextResponse.json(
        { success: false, message: `PhonePe Error: ${errorMessage}`, data: responseData },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment initiation successful.',
      data: responseData.data
    });
  } catch (error: any) {
    console.error('❌ Initiate Payment Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to process payment initiation.' },
      { status: 500 }
    );
  }
}
