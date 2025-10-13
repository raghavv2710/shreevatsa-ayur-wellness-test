
import { NextResponse } from 'next/server';

export async function POST(request: Request, { params }: { params: { merchantTransactionId: string } }) {
    try {
        const appBaseUrl = process.env.NEXT_PUBLIC_APP_BASE_URL;
        // This is the server-to-server callback from PhonePe.
        // We can process the response here, but for this flow, we will rely on the client-side GET check
        // for simplicity. We just need to redirect the user to the final status page.
        // In a production app, you would verify the payload checksum here.
        const formData = await request.formData();
        const responseData = Object.fromEntries(formData.entries());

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

        const requiredEnvVars = [
          'PHONEPE_CLIENT_ID',
          'PHONEPE_CLIENT_SECRET',
          'PHONEPE_CLIENT_VERSION',
          'PHONEPE_HOST_URL',
        ];
    
        const missing = requiredEnvVars.filter(v => !process.env[v]);
        if (missing.length > 0) {
          console.error(`❌ Status Check Missing ENV vars: ${missing.join(', ')}`);
          throw new Error('Server configuration error: Missing PhonePe credentials for status check.');
        }

        const {
            PHONEPE_CLIENT_ID,
            PHONEPE_CLIENT_SECRET,
            PHONEPE_CLIENT_VERSION,
            PHONEPE_HOST_URL,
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
        
        // 2. Check payment status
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
