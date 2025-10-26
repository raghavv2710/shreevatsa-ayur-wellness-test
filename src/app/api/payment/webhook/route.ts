
// src/app/api/payment/webhook/route.ts
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const json = JSON.parse(body || "{}");

    /**
     * PhonePe will send an Authorization header that should match SHA256(username:password)
     * You must configure the same username and password in your PhonePe dashboard.
     *
     * Header may look like:
     *  Authorization: SHA256(<hex-hash>)
     * or just the hex string — code below handles both.
     */
    const incomingAuth = (request.headers.get("Authorization") || "").trim();

    const webhookUser = process.env.PHONEPE_WEBHOOK_USER;
    const webhookPass = process.env.PHONEPE_WEBHOOK_PASS;
    if (!webhookUser || !webhookPass) {
      console.error("Webhook username/password not configured");
      return NextResponse.json({ success: false }, { status: 500 });
    }

    const expected = crypto.createHash("sha256").update(`${webhookUser}:${webhookPass}`).digest("hex");
    const incomingHex = incomingAuth.replace(/^SHA256\s*/i, "").replace(/['"]/g, "");

    if (!incomingHex || incomingHex !== expected) {
      console.warn("Webhook auth mismatch", { incomingAuth, expected });
      return NextResponse.json({ success: false }, { status: 401 });
    }

    // Verified — handle events
    const event = json.event || json?.type || "unknown";
    const payload = json.payload || json;

    // Important: rely on payload.state for payment status (COMPLETED, FAILED, PENDING)
    const state = payload?.state;

    // TODO: persist webhook event to DB / update order state
    console.log("PhonePe webhook verified:", { event, state, payload });

    // Reply 200 quickly after verification — PhonePe expects a success response.
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
