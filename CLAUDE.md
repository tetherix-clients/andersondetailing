# Anderson Auto Detailing (Tetherix client)

## Who and what
Client: Carson Anderson, Anderson Auto Detailing, Ogden UT. LLC just filed (ask Dane for the exact legal name). Instagram @andersonautodetailing_ogden.
Tetherix Studio LLC (Dane Dykman and Carter Shupe) built and runs his website, booking, Google profile and automations.
Signed deal: $450 setup. Tetherix gets 25% of Net Profit on every job for months 1 to 12 after launch, 15% for months 13 to 24, then renegotiate. Net Profit = amount collected minus a flat 12% (tax and tips excluded). Every customer must book or be recorded in Carson's Square. Deposits: $25 Express, $50 Full, $75 Showroom. Tetherix gets view only Square access and sends a monthly statement by the 5th.
Goal: about 2 bookings a day at roughly $200 (40+ booked hours a week) by spring 2027 so Carson can detail full time. Rank top 3 in the Google Map Pack and show up in AI recommendations for Ogden detailing searches.

## Business facts
- Works in his garage at his parents' house (about 1 car at a time). Address will NOT be shown publicly; final decision, don't raise it again.
- Drop off plus pickup. Pickup radius and fee not decided yet. No commercial insurance by choice; don't raise it again.
- Mobile detailing "coming spring 2027" with a waitlist on the site.
- Prices in src/data/business.ts match the contract.
- Email: carson@andersondetail.com (Tetherix also uses it for automations).
- Phone: Google Voice number on carson@andersondetail.com, Tetherix allowed to see calls and texts. Not set up yet.
- Review requests by email only. No SMS service.

## Code and hosting
- This folder is the repo tetherix-clients/andersondetailing. Astro static site plus Cloudflare Pages Functions in functions/api/. Production branch is main; ignore the old claude/... branches.
- Cloudflare Pages project "andersondetailing" (Carter's account cshupe16@gmail.com), connected to tetherix-clients/andersondetailing, auto deploys on push to main, serves andersondetail.com. The older project "andersondetail" is stale (old cshupe16-maker repo, pages.dev only); ignore it.
- wrangler.toml manages environment variables, so the dashboard can only add Secrets. KV bindings must go in wrangler.toml.
- REVIEW_KV is bound to KV namespace anderson-reviews (id 0b802ae2c7774cec8e8cf8a26f2253d5) in wrangler.toml.
- Business config: src/data/business.ts. Launch steps: docs/launch-checklist.md and `npm run check:launch`. Review system: docs/review-requests.md. Google setup: docs/google-setup.md.
- Indexing is intentionally off (sitewide noindex) until PUBLIC_ALLOW_INDEXING=true is set. Only turn it on after real booking works.

## Done and live
- All mobile service claims replaced with drop off wording; the serviceModes.mobile switch flips it back later.
- Mobile waitlist on /service-area (#mobile-waitlist) plus /api/waitlist.
- andersondetail.com/review: thank you placeholder now, auto redirects to Google once google.reviewUrl is set.
- /api/square-webhook: on a completed final payment over $75 (deposits skipped), schedules a review email 2 hours later through Resend; asks once per customer if REVIEW_KV is bound; stays off until google.reviewUrl is set.
- /api/review-request: manual send, Bearer REVIEW_ADMIN_TOKEN, "test": true sends before the Google link exists.
- Cloudflare secrets set: RESEND_API_KEY, BOOKING_FROM_EMAIL, BOOKING_TO_EMAIL, REVIEW_ADMIN_TOKEN, SQUARE_APP_SECRET, SQUARE_WEBHOOK_SIGNATURE_KEY.
- Resend (team "tetherix"): andersondetail.com verified 2026-12-15 (DKIM resend._domainkey, CNAMEs send and rsend to *.forge.rmta.net, DMARC p=none, all DNS only in Cloudflare).

## To do, in order
1. DONE 2026-12-15: email sending works (waitlist test delivered to Dane and Carson), REVIEW_KV bound.
2. Square: DONE 2026-12-15: services and prices match, online booking on, flat deposits $25/$50/$75, 1 day cut off plus policy text, email collected by default, bookingUrl set to the book.squareup.com link. Confirmation emails (accepted, accepted with changes) carry the drop off address; it stays off the public booking page. No paid view only seat and no personal access token: one free Tetherix Square app with a read only OAuth connection powers review emails and the monthly statement (docs/square-connection.md, code built). App "Tetherix Reporting" (sq0idp-MahbopWY7FJqrOP7vM5S2w) created 2026-12-15 on Carson's developer account with redirect /api/square/callback and webhook "review-emails" (payment.created, payment.updated). Secrets set and verified 2026-12-15 (connect redirects to Square, webhook rejects unsigned calls). STILL TO DO: Carson approves at /api/square/connect. Set contract.launchDate on launch day.
3. Google Voice number, then add it to business.ts.
4. Fill in the remaining TODOs in business.ts: legal name, hours, owner name (Carson), about story.
5. Pickup copy and fee table once Dane gives the radius and fee.
6. Google Business Profile on carson@andersondetail.com: service area business, no public address, category "Car detailing service", services and prices, hours, phone, website. Verification video once the LLC paperwork shows the business name. Then put the "Ask for reviews" link into google.reviewUrl, plus the Maps link.
7. Turn on indexing, submit the sitemap in Google Search Console, set up Bing Places and Apple Business Connect.
8. Carson texts all past customers the /review link once the Google link is live. QR cards in cars.

## Success metrics
Booked hours a week in Square (40+ by about April to May 2027), Google review count and rating, Google profile calls and booking clicks, Map Pack position for core Ogden detailing searches, organic traffic and booking conversion rate.

## How Dane works
Blunt and direct, no filler. No hyphens or dashes in replies. Ask before creating any file or document outside the repo. Push to main without asking. Ask only before anything that costs money, messages a customer, or deletes something.
