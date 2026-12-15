# Launch checklist — andersondetail.com

Run `npm run check:launch` at any time to see which placeholders are left.

## A. Get from Anderson (content)

- [ ] Real business **phone** (must accept texts, or set `acceptsTexts: false`)
- [ ] **Hours** (must match Square’s availability) and photo-quote **time windows**
- [ ] Google review requests: follow `docs/review-requests.md` (email domain, KV, review link, Square webhook)
- [ ] Drop-off address (his garage) → `address.street` in `src/data/business.ts` and on Google (must match exactly)
- [ ] When mobile launches: set `serviceModes.mobile: true` and `mobileComingSoon.enabled: false`, then email the waitlist (sheet tab “Waitlist”)
- [ ] Confirm **service-area** cities / any travel fee
- [ ] Confirm deposits ($25 / $50 / $75) and the Booking & Deposit Policy wording
- [ ] **Logo** file (SVG or high-res PNG) → replace `src/components/Logo.astro`, then `node scripts/make-assets.mjs`
- [ ] 10–30 **photos** from Instagram → `src/assets/gallery/` (see naming tips in `src/lib/gallery.ts`;
      `*-before.jpg` + `*-after.jpg` pairs become drag sliders)
- [ ] Owner name + short **story** + a photo for `/about`
- [ ] Real **Google reviews** (copy into `src/data/reviews.ts`; the section stays hidden until then)
- [ ] Legal name / LLC (for the privacy policy)
- [ ] Have someone review `/privacy` and `/terms` (drafts, not legal advice)

## B. Hosting (Cloudflare Pages: free, fast, runs the photo quote API)

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** →
   `cshupe16-maker/andersondetailing`.
   - Build command `npm run build` · Output `dist` · Env var `NODE_VERSION=22`
   - Production branch `main`. Preview deploys (`*.pages.dev`) are always `noindex`.
2. **Custom domain:** add `andersondetail.com` *and* `www.andersondetail.com`.
   - Domain registered at Cloudflare → automatic. Elsewhere → switch the registrar’s nameservers to Cloudflare first.
   - Redirect `www` → apex: Rules → Redirect Rules → `www.andersondetail.com/*` → `https://andersondetail.com/${1}` (301).
3. **Email:** Cloudflare → Email → **Email Routing** → `hello@andersondetail.com` → owner’s Gmail (free).
4. **Quote emails:** create a free <https://resend.com> account → add domain `andersondetail.com`
   → add its DNS records in Cloudflare → create an API key. Then in Pages → Settings → Variables and Secrets:
   - `RESEND_API_KEY` (secret), `BOOKING_TO_EMAIL` (owner’s email), `BOOKING_FROM_EMAIL` =
     `Anderson Auto Detailing <quotes@andersondetail.com>`
   - `LEADS_WEBHOOK_URL` (secret): see `docs/google-setup.md` §4
5. *(Optional)* Turnstile spam protection: Cloudflare → Turnstile → add site → set
   `PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`.
6. Redeploy, then **send a real test photo quote** and check: owner email + photos, customer email, sheet row.

## C. Square Appointments (booking + deposits)

1. Square Dashboard → **Appointments**. Add each package as a service *per vehicle size*
   (e.g. “Full Detail — Sedan/Coupe” $220, 3–4 hrs) plus the add-ons, matching `src/data/services.ts`.
2. Set business hours, buffer time between jobs and how far ahead customers can book.
3. **Deposits:** in the online booking settings, require a prepayment/deposit ($25 / $50 / $75) or
   a card on file with a cancellation fee, and paste the Booking & Deposit Policy from `/terms` into
   the cancellation policy text so customers see the same rules in both places.
4. Turn on **online booking** and copy the booking site link into `square.bookingUrl` in
   `src/data/business.ts`. Every “Book” button on the site then goes straight to Square.
   - Optional: per-package links (`square.packageUrls`) so “Select Full Detail” opens that service.
   - Optional: Square’s embed widget `<script>` src in `square.embedSrc` to keep booking on
     `andersondetail.com/book` instead of linking out.
5. Turn on Square’s booking confirmations + reminders (text and email).
6. **Revenue-share reporting:** read only Square connection, no paid team seat
   (`docs/square-connection.md`). Statement: `/api/square/statement?month=YYYY-MM`.

## D. Google

Follow `docs/google-setup.md`: Search Console → Analytics → Business Profile → job sheet.

## E. After launch

- [ ] Set `PUBLIC_ALLOW_INDEXING=true` (Production) and redeploy, then submit the sitemap in Search Console
- [ ] Instagram bio link → `andersondetail.com/ig` (tags visits as `instagram / social / bio`),
      or `andersondetail.com/schedule` to go straight to Square
- [ ] Google Business Profile website → `andersondetail.com/gbp`
- [ ] Lighthouse check on mobile (target 95+ across the board)
- [ ] SMS follow-ups: register A2P 10DLC with the texting provider. The privacy policy,
      SMS terms (`/terms#sms`) and opt-in checkbox the carriers require are already live.
