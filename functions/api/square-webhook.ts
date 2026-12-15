/**
 * POST /api/square-webhook — Cloudflare Pages Function.
 *
 * Square calls this when a payment completes. For a final bill (not a deposit)
 * it schedules the Google review request email for a couple of hours later.
 * Setup: docs/review-requests.md
 *
 * Env:
 *   SQUARE_WEBHOOK_SIGNATURE_KEY  (secret) from the Square webhook subscription
 *   SQUARE_WEBHOOK_URL            exact notification URL registered in Square
 *                                 (defaults to https://andersondetail.com/api/square-webhook)
 *   SQUARE_APP_SECRET + REVIEW_KV read only Square connection (src/lib/square.ts) to look up
 *                                 the customer's email/name. No full access token is used.
 *   RESEND_API_KEY, BOOKING_FROM_EMAIL   same as the booking emails
 *   REVIEW_KV                     optional KV binding: ask each customer only once, ever
 */
import { business } from '../../src/data/business';
import { sendReviewEmail } from '../../src/lib/review-email';
import { accessToken, readToken, squareApi, type SquareEnv } from '../../src/lib/square';

interface Env extends SquareEnv {
  SQUARE_WEBHOOK_SIGNATURE_KEY?: string;
  SQUARE_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  BOOKING_FROM_EMAIL?: string;
}

interface Ctx {
  request: Request;
  env: Env;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

async function validSignature(key: string, url: string, body: string, signature: string | null) {
  if (!signature) return false;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(url + body));
  const expected = btoa(String.fromCharCode(...new Uint8Array(mac)));
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

async function squareCustomer(env: Env, id: string) {
  if (!id) return null;
  try {
    const token = await accessToken(env);
    if (!token) return null;
    const { customer } = await squareApi<{ customer?: { email_address?: string; given_name?: string } }>(
      token,
      `/v2/customers/${encodeURIComponent(id)}`,
    );
    return customer ?? null;
  } catch (err) {
    console.error('square customer lookup failed', err);
    return null;
  }
}

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  const key = env.SQUARE_WEBHOOK_SIGNATURE_KEY;
  if (!key) return json({ ok: false, error: 'not configured' }, 503);

  const body = await request.text();
  const url = env.SQUARE_WEBHOOK_URL || `${business.url}/api/square-webhook`;
  if (!(await validSignature(key, url, body, request.headers.get('x-square-hmacsha256-signature')))) {
    return json({ ok: false, error: 'bad signature' }, 401);
  }

  let event: { type?: string; merchant_id?: string; data?: { object?: { payment?: Record<string, any> } } };
  try {
    event = JSON.parse(body);
  } catch {
    return json({ ok: false, error: 'bad json' }, 400);
  }

  // Always answer 200 for events we deliberately skip, so Square doesn't retry them.
  const skip = (reason: string) => json({ ok: true, skipped: reason });

  if (event.type !== 'payment.created' && event.type !== 'payment.updated') return skip('event type');
  // The app's webhook fires for every account connected to it; only act on Carson's.
  const connected = await readToken(env);
  if (!connected || event.merchant_id !== connected.merchant_id) return skip('not the connected account');
  const payment = event.data?.object?.payment;
  if (!payment || payment.status !== 'COMPLETED') return skip('not completed');
  if (!business.google.reviewUrl) return skip('google review link not set yet');

  const cents = Number(payment.amount_money?.amount ?? 0);
  if (cents <= business.reviewRequests.depositMaxCents) return skip('deposit');

  const customer = await squareCustomer(env, payment.customer_id);
  const email = String(customer?.email_address || payment.buyer_email_address || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return skip('no email on file');

  if (env.REVIEW_KV && (await env.REVIEW_KV.get(`asked:${email}`))) return skip('already asked');

  const sendAt = new Date(Date.now() + business.reviewRequests.delayHours * 3600_000);
  try {
    await sendReviewEmail(env, { email, firstName: customer?.given_name }, { sendAt, idempotencyKey: `review-${payment.id}` });
  } catch (err) {
    console.error('review email failed', err);
    return json({ ok: false, error: 'email failed' }, 502); // Square retries
  }
  await env.REVIEW_KV?.put(`asked:${email}`, new Date().toISOString());
  return json({ ok: true, scheduled: sendAt.toISOString() });
}
