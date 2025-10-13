
import { NextResponse } from 'next/server';

// This handles the server-to-server callback from PhonePe
export async function POST(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const { merchantTransactionId } = params;
        const formData = await request.formData();
        const responseData = Object.fromEntries(formData.entries());

        console.log("Payment Callback Received for:", merchantTransactionId);
        console.log("Response Data:", responseData);

        const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;

        // In a real app, you would verify the checksum from PhonePe here
        // before updating the order status in your database.

        if (responseData.code === 'PAYMENT_SUCCESS') {
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=success&txId=${merchantTransactionId}`, 302);
        } else {
            return NextResponse.redirect(`${appBaseUrl}/checkout?status=failure&txId=${merchantTransactionId}`, 302);
        }

    } catch (error: any) {
        console.error("Callback Error:", error);
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/checkout?status=error`, 302);
    }
}

// This endpoint allows the client-side to poll for transaction status
export async function GET(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const { merchantTransactionId } = params;
        
        const requiredEnvVars = [
            'PHONEPE_CLIENT_ID',
            'PHONEPE_CLIENT_SECRET',
            'PHONEPE_CLIENT_VERSION',
            'PHONEPE_HOST_URL',
        ];

        const missing = requiredEnvVars.filter(v => !process.env[v]);
        if (missing.length > 0) {
          throw new Error(`Server configuration error: Missing PhonePe credentials. Missing: ${missing.join(', ')}`);
        }

        const {
          PHONEPE_CLIENT_ID,
          PHONEPE_CLIENT_SECRET,
          PHONEPE_CLIENT_VERSION,
          PHONEPE_HOST_URL
        } = process.env;

        // 1. Get OAuth token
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
            throw new Error('Failed to obtain PhonePe access token for status check.');
        }

        const accessToken = tokenData.access_token;
        
        // 2. Check Order Status
        const statusResponse = await fetch(`${PHONEPE_HOST_URL}/checkout/v2/order/${merchantTransactionId}/status`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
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
