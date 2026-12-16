/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ANDERSON AUTO DETAILING — SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every page, the Google structured data (JSON-LD), the footer, the quote tool
 *  and the emails read from this file. Change a fact here and it updates
 *  everywhere.
 *
 *  Anything marked `TODO:` is a placeholder that MUST be confirmed with
 *  Anderson before launch. Run `npm run check:launch` to list what's left.
 *
 *  NAP RULE (Name / Address / Phone): whatever goes here must match the
 *  Google Business Profile character-for-character. Google cross-checks it.
 */

export const business = {
  name: 'Anderson Auto Detailing',
  shortName: 'Anderson',
  legalName: 'TODO: Owner legal name / LLC name',
  domain: 'andersondetail.com',
  url: 'https://andersondetail.com',

  /** One-line pitch used in meta descriptions and social cards. */
  tagline: 'Ogden’s trusted auto detailing, done right every time. Transparent pricing, zero shortcuts.',

  hero: {
    headline: 'Ogden’s trusted auto detailing',
    headlineAccent: 'Done right, every time',
    subheadline:
      'From Utah winter road salt to everyday family messes, we bring back that new-car feel with transparent pricing and zero shortcuts.',
    cta: 'Book your detail',
  },

  /** Trust bar under the hero. */
  trustPoints: ['100% satisfaction guarantee', 'Safe for all finishes', 'Easy online booking'],

  // Business phone from the Square account. Must match Google Business Profile exactly.
  phone: '(801) 710-3876',
  phoneE164: '+18017103876',
  /**
   * Show the phone number and Call buttons anywhere on the site. Off for now:
   * customers reach Anderson by email only. Turn on to bring every Call (and
   * Text, below) button back.
   */
  acceptsCalls: false,
  /** Show "Text us" buttons when calls are on. Turn off if the number can't receive texts. */
  acceptsTexts: true,

  // TODO: confirm. Set up free forwarding with Cloudflare Email Routing → owner's Gmail.
  email: 'carson@andersondetail.com',

  /**
   * How customers get their car to us. The booking form shows a choice when
   * both are on. For now Anderson works out of his garage, so drop-off only.
   * Flip `mobile` to true once mobile detailing launches and every mobile
   * claim on the site comes back on its own.
   */
  serviceModes: { mobile: false, dropOff: true },
  /**
   * "Mobile detailing coming soon" section + waitlist (/service-area#mobile-waitlist).
   * Shown while mobile is off. `eta` is customer-facing; set it to '' to hide the date.
   */
  mobileComingSoon: { enabled: true, eta: 'spring 2027' },
  /** Shown to drop-off customers after they book. TODO: real drop-off location. */
  dropOffNote: 'We’ll send you the drop-off location when we confirm your appointment.',

  address: {
    /**
     * TODO: Anderson's drop-off address (his garage). Customers come to him,
     * so Google requires the street address on the Business Profile; put the
     * exact same string here. Only a business that travels to every customer
     * may hide its address.
     */
    street: '',
    city: 'Ogden',
    region: 'UT',
    postalCode: '84401',
    country: 'US',
  },
  /** Center of the service area (downtown Ogden). Used for the map + schema. */
  geo: { lat: 41.223, lng: -111.9738 },

  /**
   * TODO: confirm real hours. 24h format. Days omitted = closed.
   * Must match Google Business Profile hours.
   */
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
    { days: ['Saturday'], opens: '08:00', closes: '16:00' },
  ],
  hoursNote: 'By appointment',

  priceRange: '$$',

  social: {
    instagram: 'https://www.instagram.com/andersonautodetailing_ogden/',
    instagramHandle: '@andersonautodetailing_ogden',
    facebook: '', // TODO: add if they have one
    tiktok: '',
  },

  google: {
    /**
     * TODO: once the Business Profile is verified, paste the "Ask for reviews"
     * short link here (Google Business Profile → Read reviews → Get more reviews).
     * andersondetail.com/review will then redirect to it — handy for follow-up texts.
     */
    reviewUrl: '',
    /** TODO: Maps "share" link to the Business Profile (used in sameAs + footer). */
    mapsUrl: '',
  },

  /**
   * Cities served. First one is the home base.
   * TODO: confirm the real radius / any travel fee.
   */
  serviceAreas: [
    'Ogden',
    'North Ogden',
    'South Ogden',
    'Roy',
    'Riverdale',
    'Washington Terrace',
    'Pleasant View',
    'Harrisville',
    'Farr West',
    'Plain City',
    'West Haven',
    'Hooper',
    'Huntsville',
    'Eden',
    'Layton',
    'Clearfield',
    'Syracuse',
    'Kaysville',
  ],
  counties: ['Weber County', 'Davis County'],


  /**
   * SQUARE APPOINTMENTS — the real booking system (calendar, deposits,
   * reminders, Google "Book" button). Square Dashboard → Appointments →
   * Online booking.
   */
  square: {
    /**
     * Square booking site for the South Ogden location (from Square's location
     * booking profile). Every "Book" button on the site goes here.
     */
    bookingUrl: 'https://book.squareup.com/appointments/fboyamn09euure/location/L584JGBZ28H97/services',
    /**
     * Optional: Square's booking-widget <script> src, if you want booking
     * embedded right on andersondetail.com/book instead of linking out.
     */
    embedSrc: '',
    /**
     * Optional: deep links to each package on the Square booking site (open the
     * service there and copy the URL), so "Select Full Detail" skips a step.
     */
    packageUrls: {
      'express-refresh': '',
      'full-detail': '',
      'showroom-restoration': '',
    } as Record<string, string>,
    /** Carson's Square location. The read only connection refuses any account that doesn't own it. */
    locationId: 'L584JGBZ28H97',
    /**
     * Application ID of the Tetherix Square developer app (public, starts with
     * "sq0idp-"). Its secret goes in the Cloudflare secret SQUARE_APP_SECRET.
     * See docs/square-connection.md.
     */
    appId: 'sq0idp-MahbopWY7FJqrOP7vM5S2w',
  },

  /**
   * Tetherix deal, for the monthly statement (/api/square/statement).
   * Net Profit = collected minus a flat 12% (tax and tips excluded).
   * Tetherix share: 25% for months 1 to 12 after launch, 15% for months 13 to 24.
   */
  contract: {
    netProfitHaircut: 0.12,
    /** TODO: launch date (YYYY-MM-DD) once real booking is live. Until set, statements assume month 1 rate. */
    launchDate: '' as string,
    shareYear1: 0.25,
    shareYear2: 0.15,
  },

  /**
   * Automatic Google review requests (functions/api/square-webhook.ts).
   * Nothing sends until google.reviewUrl is set, so customers never get a dead link.
   */
  reviewRequests: {
    /** Signs the email ("Thanks again, Carson"). */
    senderFirstName: 'Carson',
    /** Hours after the job is paid before the email goes out. */
    delayHours: 2,
    /**
     * Payments at or below this (in cents) are treated as booking deposits and
     * skipped. Deposits are $25 / $50 / $75; the smallest final bill is $85.
     */
    depositMaxCents: 7500,
  },

  /** Preferred-time options on the photo quote form. */
  timeWindows: ['Morning (8–11am)', 'Midday (11am–2pm)', 'Afternoon (2–5pm)'],

  about: {
    /** TODO: replace with the owner's real story, in their own words. */
    owner: 'TODO: Owner first name',
    story: [
      'Anderson Auto Detailing is a locally run detailing business in Ogden, Utah. We started it for a simple reason: most people want their car properly cleaned, at a fair price they know up front, by someone who does not cut corners.',
      'Every vehicle gets the same care, whether it is a daily-driven minivan or a weekend toy: safe wash methods, the right products for each surface, and a final walk-around with you before we call it done. If you are not happy, we make it right. That is our 100% satisfaction guarantee.',
    ],
  },

  /** Small footer credit. Set to null to hide. */
  credit: { label: 'Site by Tetherix Studio', url: '' },
} as const;

export type Business = typeof business;

/** "Mon–Fri 8am–6pm" style summary for compact UI. */
export function hoursSummary(): string[] {
  const short: Record<string, string> = {
    Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu',
    Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun',
  };
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const suffix = h >= 12 ? 'pm' : 'am';
    const hr = h % 12 === 0 ? 12 : h % 12;
    return m ? `${hr}:${String(m).padStart(2, '0')}${suffix}` : `${hr}${suffix}`;
  };
  return business.hours.map((h) => {
    const days =
      h.days.length > 2
        ? `${short[h.days[0]]}–${short[h.days[h.days.length - 1]]}`
        : h.days.map((d) => short[d]).join(', ');
    return `${days} ${fmt(h.opens)}–${fmt(h.closes)}`;
  });
}

export const telHref = `tel:${business.phoneE164}`;
export const smsHref = `sms:${business.phoneE164}`;
export const mailHref = `mailto:${business.email}`;
/** Whether the site shows the phone number and Call / Text buttons. */
export const showPhone = business.acceptsCalls;
export const showTexts = business.acceptsCalls && business.acceptsTexts;
/** How the site says it replies to quotes and questions: "text" or "email". */
export const replyBy = showTexts ? 'text' : 'email';
