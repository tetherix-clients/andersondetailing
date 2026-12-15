/**
 * GET /api/square/callback — Square sends Carson back here after he clicks
 * Allow on the approval screen. Swaps the one time code for a read only token,
 * checks the account really owns Carson's location, and stores the token.
 */
import { business } from '../../../src/data/business';
import { obtainToken, redirectUri, saveToken, squareApi, squareReady, type SquareEnv } from '../../../src/lib/square';

const page = (title: string, text: string, status = 200) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<div style="font:16px/1.6 -apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;margin:15vh auto;padding:0 20px;color:#111">
<h1 style="font-size:22px">${title}</h1><p>${text}</p></div>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );

export async function onRequestGet({ request, env }: { request: Request; env: SquareEnv }): Promise<Response> {
  if (!squareReady(env)) return page('Not set up yet', 'The Square connection is missing its settings.', 503);

  const q = new URL(request.url).searchParams;
  if (q.get('error')) return page('Not connected', 'Square says the connection was not approved. Nothing was changed.', 400);

  const state = q.get('state') || '';
  const code = q.get('code') || '';
  if (!state || !code || !(await env.REVIEW_KV!.get(`square:state:${state}`))) {
    return page('Link expired', 'This connection link is old or was already used. Start again from /api/square/connect.', 400);
  }
  await env.REVIEW_KV!.delete?.(`square:state:${state}`);

  let token;
  try {
    token = await obtainToken(env, { grant_type: 'authorization_code', code, redirect_uri: redirectUri() });
  } catch (err) {
    console.error('square code exchange failed', err);
    return page('Not connected', 'Square did not accept the approval. Try again in a minute.', 502);
  }

  // Only Carson's account may be connected: it must own his location.
  try {
    await squareApi(token.access_token, `/v2/locations/${encodeURIComponent(business.square.locationId)}`);
  } catch {
    return page('Wrong Square account', `That Square account does not own the ${business.name} location, so it was not connected.`, 403);
  }

  await saveToken(env, {
    access_token: token.access_token,
    refresh_token: token.refresh_token || '',
    expires_at: token.expires_at,
    merchant_id: token.merchant_id,
    connected_at: new Date().toISOString(),
  });
  return page('Connected', `${business.name}'s Square is connected with read only access. You can close this page.`);
}
