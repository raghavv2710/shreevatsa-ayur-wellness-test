
import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const { merchantTransactionId } = params;
        const formData = await request.formData();
        const responseData = Object.fromEntries(formData.entries());

        // In a real application, you would now verify the transaction status and signature
        // from PhonePe. For this example, we will just log the response and redirect.
        console.log("Payment Callback Received for:", merchantTransactionId);
        console.log("Response Data:", responseData);

        // This is a simplified redirect. In a real app, you'd have a dedicated
        // success or failure page and pass some state.
        const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;

        if (responseData.code === 'PAYMENT_SUCCESS') {
             // Here you would typically:
             // 1. Verify the checksum from PhonePe to ensure the request is legitimate.
             // 2. Query your database for the order with `merchantTransactionId`.
             // 3. Update the order status to "Paid".
             // 4. Redirect to a success page.
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=success&txId=${merchantTransactionId}`, 302);
        } else {
             // Handle other statuses (e.g., 'PAYMENT_ERROR', 'PAYMENT_PENDING')
             // 1. Update order status in your DB.
             // 2. Redirect to a failure/pending page.
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=failure&txId=${merchantTransactionId}`, 302);
        }

    } catch (error: any) {
        console.error("Callback Error:", error);
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/checkout?status=error`, 302);
    }
}

// This GET endpoint is for client-side status checking (e.g., with Postman or a client-side fetch)
export async function GET(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const { merchantTransactionId } = params;
        
        if (!process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID || !process.env.PHONEPE_SALT_KEY || !process.env.PHONEPE_SALT_INDEX) {
            throw new Error("PhonePe credentials are not set.");
        }

        const merchantId = process.env.NEXT_PUBLIC_PHONEPE_MERCHANT_ID;
        const saltKey = process.env.PHONEPE_SALT_KEY;
        const saltIndex = parseInt(process.env.PHONEPE_SALT_INDEX, 10);

        const stringToHash = `/pg/v1/status/${merchantId}/${merchantTransactionId}${saltKey}`;
        const hash = crypto.createHash('sha256').update(stringToHash).digest('hex');
        const xVerify = `${hash}###${saltIndex}`;

        const phonepeHostUrl = process.env.PHONEPE_HOST_URL;
        
        const response = await fetch(`${phonepeHostUrl}/pg/v1/status/${merchantId}/${merchantTransactionId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-VERIFY': xVerify,
                'X-MERCHANT-ID': merchantId,
            },
        });

        if (!response.ok) {
            throw new Error(`PhonePe status check API failed with status: ${response.status}`);
        }

        const data = await response.json();

        return NextResponse.json(data);
    } catch (error: any) {
        console.error("Status Check Error:", error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
