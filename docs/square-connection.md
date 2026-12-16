# Square read only connection

One free Square developer app ("Tetherix Reporting", app ID sq0idp-MahbopWY7FJqrOP7vM5S2w,
created on Carson's own developer account) that Carson approves once on
Square's own approval screen. It replaces both a paid "view only" team seat and
a personal access token (which would give full control of his account).

What it can do: **read** payments, orders, customers, appointments and the
business profile. It cannot charge, refund, edit, cancel or delete anything.
Carson can revoke it any time in Square Dashboard → Account & Settings → App
integrations (or Apps).

It powers two things:
- `/api/square-webhook`: review email after each paid job (looks up the customer's name and email).
- `/api/square/statement`: the monthly Tetherix statement.

## Code
- `src/lib/square.ts`: scopes, token storage in `REVIEW_KV` (key `square:oauth`), automatic renewal.
- `functions/api/square/connect.ts`: sends Carson to Square's approval screen.
- `functions/api/square/callback.ts`: Square sends him back here; the token is saved only if the account owns location `L584JGBZ28H97`.
- `functions/api/square/statement.ts`: monthly numbers.

Scopes asked for: `MERCHANT_PROFILE_READ PAYMENTS_READ ORDERS_READ CUSTOMERS_READ APPOINTMENTS_READ APPOINTMENTS_ALL_READ`.

## Setup (once)
All done 2026-12-15. Secrets set in Cloudflare, Carson approved, token saved in REVIEW_KV (square:oauth) for merchant MLVESFRR69T49. Steps kept for reference.

1. Done: developer.squareup.com, signed in as Carson → app "Tetherix Reporting" (free), redirect URL and webhook "review-emails" set.
2. Production → **OAuth**:
   - Redirect URL: `https://andersondetail.com/api/square/callback`
   - Copy the **Application ID** (starts `sq0idp-`) into `square.appId` in `src/data/business.ts` (it is public).
   - Copy the **Application secret** into the Cloudflare Pages secret `SQUARE_APP_SECRET` (project andersondetailing).
3. Production → **Webhooks** → Add subscription:
   - URL `https://andersondetail.com/api/square-webhook`, events `payment.created`, `payment.updated`.
   - Copy its **Signature key** into the secret `SQUARE_WEBHOOK_SIGNATURE_KEY`.
4. Push and let it deploy.
5. Carson opens `https://andersondetail.com/api/square/connect`, signs in to Square, checks the list says read only, clicks **Allow**. The page says "Connected".

No personal access token. No `SQUARE_ACCESS_TOKEN` secret.

## Monthly statement (by the 5th)

```
curl -H "Authorization: Bearer YOUR_REVIEW_ADMIN_TOKEN" \
  "https://andersondetail.com/api/square/statement?month=2027-01"
```

Add `&format=csv` for one row per payment. The math, per the contract:
- collected = completed payments (deposits included) minus refunds, minus sales tax, minus tips
- net profit = collected × 0.88
- Tetherix share = 25% of net profit for months 1 to 12, 15% for months 13 to 24, `null` after (renegotiate)

Set `contract.launchDate` in `src/data/business.ts` on launch day so the month count is right.
Months are calendar months in Mountain time.

## If it stops working
The token renews itself when used. If Carson revokes the app, or the statement
says the connection failed to renew, he opens `/api/square/connect` again.
