# Google review requests

Every review ask points at one link: **andersondetail.com/review**.

| Piece | What it does |
|---|---|
| `/review` page | Until the Google review link is set: a thank you page that says reviews open soon and offers Instagram. After: redirects straight to Google's review box (build writes a 302). |
| `functions/api/square-webhook.ts` | When a Square payment completes and it is a final bill (over $75, so not a deposit), schedules the review email for 2 hours later. Asks each customer once (with `REVIEW_KV`). |
| `functions/api/review-request.ts` | Sends the same email by hand: past customers and tests. |
| `src/lib/review-email.ts` | The email itself. Signed by Carson, replies go to `business.email`. |
| `business.reviewRequests` in `src/data/business.ts` | Sender name, delay hours, deposit cutoff. |

**Rule:** everyone gets the ask. Never filter by how happy someone seems (Google calls that review gating).

Nothing sends automatically until `google.reviewUrl` is set, so no customer ever gets a link that goes nowhere.

## Setup

### 1. Email sending (also powers the booking form and the mobile waitlist)
1. Resend: add domain `andersondetail.com`, add the DNS records it shows in Cloudflare DNS, wait for Verified.
2. Cloudflare Pages → `andersondetail` → Settings → Variables and secrets (Production):
   - `RESEND_API_KEY` (secret)
   - `BOOKING_FROM_EMAIL` = `Carson at Anderson Auto Detailing <carson@andersondetail.com>`
   - `BOOKING_TO_EMAIL` = `carson@andersondetail.com`
   - `REVIEW_ADMIN_TOKEN` (secret): any long random string. Keep it in the Tetherix password manager.
3. Redeploy.

### 2. Ask each customer only once
Cloudflare → Storage → KV → create namespace `anderson-reviews`. Done: the `REVIEW_KV` binding lives in wrangler.toml (namespace id 0b802ae2c7774cec8e8cf8a26f2253d5).

### 3. Google review link (after the Business Profile is verified)
Business Profile → Read reviews → **Get more reviews** → copy the link → paste into `google.reviewUrl` in `src/data/business.ts` → push to `main`. `/review` now goes to Google and automatic emails switch on.

### 4. Square (after Carson's Square account is live)
1. developer.squareup.com → create an app (Production).
2. Webhooks → Add subscription:
   - URL: `https://andersondetail.com/api/square-webhook`
   - Events: `payment.created`, `payment.updated`
3. Copy the subscription's **Signature key** → Pages secret `SQUARE_WEBHOOK_SIGNATURE_KEY`.
4. Credentials → Production access token → Pages secret `SQUARE_ACCESS_TOKEN` (used only to look up the customer's name and email).
5. Redeploy. In Square's webhook page use **Send test event**: the response should be `200`.

The booking form must collect email (Square Appointments does by default), otherwise the webhook skips that customer.

## Sending by hand (past customers, tests)

```
curl -X POST https://andersondetail.com/api/review-request \
  -H "Authorization: Bearer YOUR_REVIEW_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"email":"someone@example.com","firstName":"Sam"}'
```

Add `"test": true` to send before the Google link exists (it then lands on the thank you page). Add `"force": true` to resend to someone already asked.

## QR card for the dashboard
Print a QR code for `andersondetail.com/review` on a small card. Leave one in every car at pickup.
