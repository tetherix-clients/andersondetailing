/**
 * GET /api/square/connect — starts the read only Square connection.
 *
 * Opens Square's own approval screen. Carson signs in to Square there and
 * clicks Allow; Square then sends him back to /api/square/callback.
 * The screen lists exactly what is asked for: read only access, nothing else.
 */
import { business } from '../../../src/data/business';
import { SQUARE_BASE, SQUARE_SCOPES, squareReady, type SquareEnv } from '../../../src/lib/square';

export async function onRequestGet({ env }: { env: SquareEnv }): Promise<Response> {
  if (!squareReady(env)) {
    return new Response('Square connection is not set up yet (app ID, SQUARE_APP_SECRET or REVIEW_KV missing).', { status: 503 });
  }
  const state = crypto.randomUUID();
  await env.REVIEW_KV!.put(`square:state:${state}`, '1', { expirationTtl: 900 });

  const url = new URL(`${SQUARE_BASE}/oauth2/authorize`);
  url.searchParams.set('client_id', business.square.appId);
  url.searchParams.set('scope', SQUARE_SCOPES.join(' '));
  url.searchParams.set('session', 'false');
  url.searchParams.set('state', state);
  url.searchParams.set('redirect_uri', `${business.url}/api/square/callback`);
  return Response.redirect(url.toString(), 302);
}
