/**
 * GET /api/square/statement?month=2027-01 — Tetherix monthly statement.
 *
 * Pulls Carson's completed payments for one calendar month (Mountain time)
 * through the read only Square connection and applies the contract:
 *   collected  = payments received, minus refunds, minus sales tax, minus tips
 *   net profit = collected minus a flat 12%
 *   Tetherix   = 25% of net profit (months 1 to 12), 15% (months 13 to 24)
 * Deposits are included: they are money collected toward the job.
 *
 *   curl -H "Authorization: Bearer $REVIEW_ADMIN_TOKEN" \
 *     "https://andersondetail.com/api/square/statement?month=2027-01"
 *
 * Add &format=csv for one row per payment (for the statement attachment).
 * Env: REVIEW_ADMIN_TOKEN, plus the Square connection (src/lib/square.ts).
 */
import { business } from '../../../src/data/business';
import { accessToken, squareApi, type SquareEnv } from '../../../src/lib/square';

interface Env extends SquareEnv {
  REVIEW_ADMIN_TOKEN?: string;
}

const TZ = 'America/Denver';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

/** UTC instant of local midnight on the 1st of year/month in Denver. */
function denverMonthStart(year: number, month: number) {
  const guess = new Date(Date.UTC(year, month - 1, 1, 7)); // 00:00 MST
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'shortOffset' })
    .formatToParts(guess)
    .find((p) => p.type === 'timeZoneName')!.value; // "GMT-7" or "GMT-6"
  const hours = -Number(offset.replace('GMT', '') || 0);
  return new Date(Date.UTC(year, month - 1, 1, hours));
}

/** 1-based contract month of a statement month, counted from the launch month. */
function contractMonth(year: number, month: number) {
  const launch = business.contract.launchDate;
  if (!launch) return null;
  const [ly, lm] = launch.split('-').map(Number);
  return (year - ly) * 12 + (month - lm) + 1;
}

const cents = (m?: { amount?: number }) => Number(m?.amount ?? 0);
const dollars = (c: number) => Math.round(c) / 100;

export async function onRequestGet({ request, env }: { request: Request; env: Env }): Promise<Response> {
  if (!env.REVIEW_ADMIN_TOKEN) return json({ ok: false, error: 'not configured' }, 503);
  if (request.headers.get('authorization') !== `Bearer ${env.REVIEW_ADMIN_TOKEN}`) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }

  const q = new URL(request.url).searchParams;
  const m = /^(\d{4})-(\d{2})$/.exec(q.get('month') || '');
  if (!m) return json({ ok: false, error: 'pass ?month=YYYY-MM' }, 400);
  const year = Number(m[1]);
  const month = Number(m[2]);

  let token: string | null;
  try {
    token = await accessToken(env);
  } catch (err) {
    console.error('square token refresh failed', err);
    return json({ ok: false, error: 'square connection failed to renew; reconnect at /api/square/connect' }, 502);
  }
  if (!token) return json({ ok: false, error: 'square not connected yet (/api/square/connect)' }, 503);

  const begin = denverMonthStart(year, month);
  const end = denverMonthStart(month === 12 ? year + 1 : year, month === 12 ? 1 : month + 1);

  // 1. Every payment in the month for Carson's location.
  const payments: Record<string, any>[] = [];
  let cursor = '';
  do {
    const params = new URLSearchParams({
      begin_time: begin.toISOString(),
      end_time: end.toISOString(),
      location_id: business.square.locationId,
      sort_order: 'ASC',
      limit: '100',
    });
    if (cursor) params.set('cursor', cursor);
    const page = await squareApi<{ payments?: Record<string, any>[]; cursor?: string }>(token, `/v2/payments?${params}`);
    payments.push(...(page.payments ?? []));
    cursor = page.cursor ?? '';
  } while (cursor);

  const done = payments.filter((p) => p.status === 'COMPLETED');

  // 2. Sales tax lives on the order. Split each order's tax across its payments by amount.
  const orderIds = [...new Set(done.map((p) => p.order_id).filter(Boolean))] as string[];
  const orderTax: Record<string, { tax: number; total: number }> = {};
  for (let i = 0; i < orderIds.length; i += 100) {
    const { orders } = await squareApi<{ orders?: Record<string, any>[] }>(token, '/v2/orders/batch-retrieve', {
      method: 'POST',
      body: JSON.stringify({ location_id: business.square.locationId, order_ids: orderIds.slice(i, i + 100) }),
    });
    for (const o of orders ?? []) orderTax[o.id] = { tax: cents(o.total_tax_money), total: cents(o.total_money) };
  }

  const rows = done.map((p) => {
    const amount = cents(p.amount_money); // what the customer paid, before tip, tax included
    const tip = cents(p.tip_money);
    const refunded = cents(p.refunded_money);
    const o = p.order_id ? orderTax[p.order_id] : undefined;
    const tax = o && o.total > 0 ? Math.round((o.tax * amount) / o.total) : 0;
    const refundedNoTip = Math.min(refunded, amount);
    const taxKept = amount > 0 ? Math.round(tax * (1 - refundedNoTip / amount)) : 0;
    const collected = amount - refundedNoTip - taxKept;
    return {
      id: p.id,
      date: new Date(p.created_at).toLocaleDateString('en-US', { timeZone: TZ }),
      customer_id: p.customer_id ?? '',
      kind: amount <= business.reviewRequests.depositMaxCents ? 'deposit' : 'payment',
      paid: dollars(amount),
      tip: dollars(tip),
      tax: dollars(taxKept),
      refunded: dollars(refundedNoTip),
      collected: dollars(collected),
      _collectedCents: collected,
    };
  });

  const collectedCents = rows.reduce((s, r) => s + r._collectedCents, 0);
  const netCents = collectedCents * (1 - business.contract.netProfitHaircut);
  const cm = contractMonth(year, month);
  const rate =
    cm === null ? business.contract.shareYear1 : cm < 1 ? 0 : cm <= 12 ? business.contract.shareYear1 : cm <= 24 ? business.contract.shareYear2 : null;

  if (q.get('format') === 'csv') {
    const head = 'date,payment_id,customer_id,kind,paid,tip,tax,refunded,collected';
    const lines = rows.map((r) => [r.date, r.id, r.customer_id, r.kind, r.paid, r.tip, r.tax, r.refunded, r.collected].join(','));
    return new Response([head, ...lines].join('\n') + '\n', {
      headers: {
        'content-type': 'text/csv; charset=utf-8',
        'content-disposition': `attachment; filename="anderson-${m[0]}.csv"`,
        'cache-control': 'no-store',
      },
    });
  }

  return json({
    ok: true,
    month: m[0],
    contractMonth: cm,
    note: cm === null ? 'contract.launchDate not set in business.ts; month 1 rate assumed' : cm > 24 ? 'past month 24: renegotiate' : undefined,
    payments: rows.length,
    collected: dollars(collectedCents),
    tipsExcluded: dollars(rows.reduce((s, r) => s + r.tip * 100, 0)),
    taxExcluded: dollars(rows.reduce((s, r) => s + r.tax * 100, 0)),
    refunds: dollars(rows.reduce((s, r) => s + r.refunded * 100, 0)),
    netProfit: dollars(netCents),
    tetherixRate: rate,
    tetherixShare: rate === null ? null : dollars(netCents * rate),
    rows: rows.map(({ _collectedCents, ...r }) => r),
  });
}
