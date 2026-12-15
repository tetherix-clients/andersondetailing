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
Follow `docs/square-connection.md`: one read only app, approved by Carson, plus the webhook
(`payment.created`, `payment.updated` to `https://andersondetail.com/api/square-webhook`) and the
secrets `SQUARE_APP_SECRET` and `SQUARE_WEBHOOK_SIGNATURE_KEY`. No personal access token.
Webhook events from any account other than the connected one are ignored.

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
