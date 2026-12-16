# Anderson Auto Detailing (Tetherix client)

## Who and what
Client: Carson Anderson, Anderson Auto Detailing, Ogden UT. LLC just filed (ask Dane for the exact legal name). Instagram @andersonautodetailing_ogden.
Tetherix Studio LLC (Dane Dykman and Carter Shupe) built and runs his website, booking, Google profile and automations.
Signed deal: $450 setup. Tetherix gets 25% of Net Profit on every job for months 1 to 12 after launch, 15% for months 13 to 24, then renegotiate. Net Profit = amount collected minus a flat 12% (tax and tips excluded). Every customer must book or be recorded in Carson's Square. Deposits: $25 Express, $50 Full, $75 Showroom. Tetherix gets view only Square access (done as a free read only connection, see Square below) and sends a monthly statement by the 5th.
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
- /api/square/statement?month=YYYY-MM (Bearer REVIEW_ADMIN_TOKEN, add &format=csv for a spreadsheet): monthly collected, net profit and Tetherix share. Tetherix share is 0 until contract.launchDate is set.
- Terms page and FAQ use the exact cancellation and weather wording saved in Square.
- Cloudflare secrets set: RESEND_API_KEY, BOOKING_FROM_EMAIL, BOOKING_TO_EMAIL, REVIEW_ADMIN_TOKEN, SQUARE_APP_SECRET, SQUARE_WEBHOOK_SIGNATURE_KEY.
- Resend (team "tetherix"): andersondetail.com verified 2026-12-15 (DKIM resend._domainkey, CNAMEs send and rsend to *.forge.rmta.net, DMARC p=none, all DNS only in Cloudflare).

## Square
- Carson's Square, location L584JGBZ28H97, merchant MLVESFRR69T49. Services and prices match the contract, online booking on, flat deposits $25/$50/$75, 1 day cut off plus cancellation and weather policy, email collected by default. bookingUrl in business.ts is the book.squareup.com link.
- Drop off address goes out only in the "accepted" and "accepted with changes" confirmation emails (Communications, Custom notifications). Never on the public booking page or the site. Not yet confirmed on a real booking; check the first one.
- Availability currently only Mon to Wed 8 AM to 6 PM. Fix when Carson gives his hours (to do 4).
- No paid team seat and no personal access token. One free developer app on Carson's developer account, "Tetherix Reporting" (app ID sq0idp-MahbopWY7FJqrOP7vM5S2w), with read only OAuth: merchant profile, payments, orders, customers, appointments. Redirect /api/square/callback. Webhook subscription "review-emails" (payment.created, payment.updated) to /api/square-webhook.
- Connected 2026-12-15: Carson clicked Allow at /api/square/connect. Token lives in REVIEW_KV key square:oauth and renews itself about 7 days before it expires. If it ever breaks, just open /api/square/connect again while signed in as Carson.
- Ignore the "active token" Square shows on the app's OAuth page from before the connection; that is Square's own owner token, never used.
- Details and math: docs/square-connection.md.

## To do, in order
1. DONE 2026-12-15: email sending works (waitlist test delivered to Dane and Carson), REVIEW_KV bound.
2. DONE 2026-12-15: Square set up and connected (see Square above). Only thing left: set contract.launchDate in business.ts on launch day.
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
