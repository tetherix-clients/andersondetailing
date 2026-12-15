/**
 * Read only connection to Carson's Square account (OAuth).
 *
 * Carson approves the Tetherix Square app once on Square's own approval screen
 * (/api/square/connect). Square hands back a token that can only READ
 * payments, orders, customers, appointments and the business profile. It can
 * never charge, refund, edit or delete anything. The token lives in REVIEW_KV
 * and renews itself; nobody has to copy it around.
 *
 * Used by /api/square-webhook (review emails) and /api/square/statement
 * (monthly Tetherix statement). Setup: docs/square-connection.md
 */
import { business } from '../data/business';

export const SQUARE_BASE = 'https://connect.squareup.com';
export const SQUARE_VERSION = '2024-10-17';

/** Read only permissions asked for on Square's approval screen. */
export const SQUARE_SCOPES = [
  'MERCHANT_PROFILE_READ', // confirm it is Carson's account (location check)
  'PAYMENTS_READ',
  'ORDERS_READ', // tax per order, for Net Profit
  'CUSTOMERS_READ', // name and email for the review email
  'APPOINTMENTS_READ',
  'APPOINTMENTS_ALL_READ',
];

export interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  delete?(key: string): Promise<void>;
}

export interface SquareEnv {
  /** Application secret of the Tetherix Square app (Cloudflare secret). */
  SQUARE_APP_SECRET?: string;
  REVIEW_KV?: KV;
}

export interface SquareToken {
  access_token: string;
  refresh_token: string;
  expires_at: string;
  merchant_id: string;
  connected_at: string;
}

const TOKEN_KEY = 'square:oauth';
/** Renew when the token has less than this left (Square tokens last 30 days). */
const RENEW_BEFORE_MS = 7 * 24 * 3600_000;

export const redirectUri = () => `${business.url}/api/square/callback`;

export function squareReady(env: SquareEnv) {
  return Boolean(business.square.appId && env.SQUARE_APP_SECRET && env.REVIEW_KV);
}

export async function readToken(env: SquareEnv): Promise<SquareToken | null> {
  const raw = await env.REVIEW_KV?.get(TOKEN_KEY);
  return raw ? (JSON.parse(raw) as SquareToken) : null;
}

export async function saveToken(env: SquareEnv, t: SquareToken) {
  await env.REVIEW_KV!.put(TOKEN_KEY, JSON.stringify(t));
}

/** POST /oauth2/token for a first code or a refresh. */
export async function obtainToken(env: SquareEnv, body: Record<string, string>) {
  const res = await fetch(`${SQUARE_BASE}/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Square-Version': SQUARE_VERSION },
    body: JSON.stringify({ client_id: business.square.appId, client_secret: env.SQUARE_APP_SECRET, ...body }),
  });
  const data = (await res.json()) as Record<string, any>;
  if (!res.ok || !data.access_token) throw new Error(`Square token ${res.status}: ${JSON.stringify(data.errors ?? data)}`);
  return data as { access_token: string; refresh_token?: string; expires_at: string; merchant_id: string };
}

/** A valid read only access token, renewed if it is close to expiring. Null if never connected. */
export async function accessToken(env: SquareEnv): Promise<string | null> {
  if (!squareReady(env)) return null;
  const t = await readToken(env);
  if (!t) return null;
  if (Date.parse(t.expires_at) - Date.now() > RENEW_BEFORE_MS) return t.access_token;
  const fresh = await obtainToken(env, { grant_type: 'refresh_token', refresh_token: t.refresh_token });
  const next: SquareToken = {
    ...t,
    access_token: fresh.access_token,
    refresh_token: fresh.refresh_token || t.refresh_token,
    expires_at: fresh.expires_at,
  };
  await saveToken(env, next);
  return next.access_token;
}

/** GET or POST a Square API path with the read only token. */
export async function squareApi<T = any>(token: string, path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${SQUARE_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Square-Version': SQUARE_VERSION,
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  });
  const data = (await res.json()) as T & { errors?: unknown };
  if (!res.ok) throw new Error(`Square ${path} ${res.status}: ${JSON.stringify(data.errors ?? data)}`);
  return data;
}
