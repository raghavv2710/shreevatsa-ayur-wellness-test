
import { NextResponse } from 'next/server';
import sha256 from 'crypto-js/sha256';

export async function POST(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const formData = await request.formData();
        const responseData = Object.fromEntries(formData.entries());

        const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;

        if (responseData.code === 'PAYMENT_SUCCESS') {
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=success&orderId=${params.merchantTransactionId}`, 302);
        } else {
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=failure&orderId=${params.merchantTransactionId}`, 302);
        }

    } catch (error: any) {
        console.error("Callback Error:", error);
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/checkout?status=error`, 302);
    }
}

export async function GET(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const { merchantTransactionId } = params;
        const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID;
        const saltKey = process.env.PHONEPE_SALT_KEY;
        const saltIndex = process.env.PHONEPE_SALT_INDEX;
        const phonepeHostUrl = process.env.PHONEPE_HOST_URL;
        
        if (!merchantId || !saltKey || !saltIndex || !phonepeHostUrl) {
            throw new Error('Server configuration error: Missing PhonePe credentials.');
        }

        const stringToHash = `/pg/v1/status/${merchantId}/${merchantTransactionId}${saltKey}`;
        const sha256Hash = sha256(stringToHash).toString();
        const xVerify = `${sha256Hash}###${saltIndex}`;

        const statusResponse = await fetch(`${phonepeHostUrl}/pg/v1/status/${merchantId}/${merchantTransactionId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': xVerify,
                'X-MERCHANT-ID': merchantId,
            },
        });

        if (!statusResponse.ok) {
            throw new Error(`PhonePe status check API failed with status: ${statusResponse.status}`);
        }

        const data = await statusResponse.json();

        return NextResponse.json(data);
    } catch (error: any) {
        console.error("Status Check Error:", error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
