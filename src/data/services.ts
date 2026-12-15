/**
 * Packages, add-ons and pricing — from Anderson's pricing sheet.
 * The booking form, the pricing cards, the service pages, Google structured
 * data and the booking emails all read from here, so prices only change here.
 */

export type VehicleSize = 'sedan' | 'midsize' | 'large';

export const vehicleSizes: { id: VehicleSize; name: string; short: string; hint: string }[] = [
  { id: 'sedan', name: 'Sedan / Coupe', short: 'Sedan', hint: 'Sedans, coupes, hatchbacks' },
  { id: 'midsize', name: 'Midsize SUV / Truck', short: 'Midsize SUV/Truck', hint: 'Crossovers, 2-row SUVs, mid-size trucks' },
  { id: 'large', name: 'Large SUV / Minivan', short: 'Large SUV/Minivan', hint: '3-row SUVs, full-size trucks, minivans' },
];

export interface Package {
  slug: string;
  name: string;
  badge?: string;
  prices: Record<VehicleSize, number>;
  /** Upfront deposit, credited to the final bill. */
  deposit: number;
  tagline: string;
  /** "Everything in X, plus:" */
  buildsOn?: string;
  included: string[];
  time: string;
  cta: string;
  /** Longer copy for the package's own page (SEO). */
  intro: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
  icon: 'sparkle' | 'car' | 'shield';
}

export const packages: Package[] = [
  {
    slug: 'express-refresh',
    name: 'Express Refresh',
    prices: { sedan: 110, midsize: 135, large: 160 },
    deposit: 25,
    tagline: 'A thorough reset for well-maintained vehicles.',
    included: [
      'Hand wash, microfiber dry, and bug/road-film rinse',
      'Wheel face wash, tire clean & shine, and streak-free glass',
      'Full cabin vacuum and door jamb wipe-down',
      'Dashboard, console, cupholder, and door panel wipe-down',
    ],
    time: '1.5 – 2 hours',
    cta: 'Select Express Refresh',
    intro: [
      'The Express Refresh is a fast, thorough inside-and-out reset for vehicles that are already in decent shape. A careful hand wash and microfiber dry outside, a full vacuum and wipe-down inside, and streak-free glass all around.',
      'It is the easy way to keep a clean car clean between deeper details, and it is gentle on your paint, unlike a tunnel wash.',
    ],
    idealFor: ['Well-kept daily drivers', 'Upkeep between Full Details', 'Before a trip or event', 'Quick turnaround'],
    faqs: [
      {
        q: 'Is the Express Refresh enough for my car?',
        a: 'If your vehicle gets cleaned regularly and just needs a solid reset, yes. If it has stains, ground-in dirt or has not been detailed in a while, the Full Detail is the better fit.',
      },
      {
        q: 'Can I add protection to an Express Refresh?',
        a: 'Yes. Add the Wax / Paint Sealant Upgrade (+$80) for 3–6 months of gloss and UV protection.',
      },
    ],
    seo: {
      title: 'Express Car Wash & Interior Refresh in Ogden, UT | From $110',
      description:
        'Express Refresh detail in Ogden, Utah: hand wash, tire shine, glass, full vacuum and interior wipe-down. From $110. Book online.',
    },
    icon: 'car',
  },
  {
    slug: 'full-detail',
    name: 'Full Detail',
    badge: 'Most popular',
    prices: { sedan: 220, midsize: 260, large: 300 },
    deposit: 50,
    tagline: 'Our complete interior & exterior deep clean—built for daily drivers and Utah weather.',
    buildsOn: 'Express Refresh',
    included: [
      'Deep wheel barrel & wheel-well cleaning',
      'Hand-applied wax or spray sealant (3–6 months of UV/weather protection)',
      'Compressed-air crevice blowout & matte UV interior dressing',
      'Leather cleaning & conditioning, trunk vacuum, and light spot stain removal',
    ],
    time: '3 – 4 hours',
    cta: 'Select Full Detail',
    intro: [
      'The Full Detail is our complete interior and exterior deep clean, built for daily drivers and Northern Utah weather. Winter road salt, summer dust and everyday family messes all get handled.',
      'Outside, we go deeper on wheels and wheel wells and finish with hand-applied wax or sealant for months of protection. Inside, compressed air blows out every crevice, leather gets cleaned and conditioned, and surfaces get a matte, non-greasy UV dressing.',
    ],
    idealFor: ['Daily drivers', 'Post-winter salt cleanup', 'Families & kids', 'Selling or trading in'],
    faqs: [
      {
        q: 'How long does a Full Detail take?',
        a: 'Plan on 3 to 4 hours. Larger vehicles or interiors that need extra attention can take a bit longer, and we will let you know ahead of time.',
      },
      {
        q: 'Does the Full Detail remove stains?',
        a: 'Light spot stain removal is included. For deep dirt, coffee spills or winter salt stains in carpet and seats, add Carpet & Seat Steam Extraction (+$55).',
      },
    ],
    seo: {
      title: 'Full Car Detailing in Ogden, UT | Interior + Exterior From $220',
      description:
        'Complete interior and exterior car detailing in Ogden, Utah with wax or sealant protection and leather conditioning. From $220. Book online.',
    },
    icon: 'sparkle',
  },
  {
    slug: 'showroom-restoration',
    name: 'Showroom Restoration',
    prices: { sedan: 320, midsize: 370, large: 420 },
    deposit: 75,
    tagline: 'Maximum protection and top-to-bottom restoration for heavily used vehicles or pre-sale prep.',
    buildsOn: 'Full Detail',
    included: [
      'Clay bar paint decontamination & machine-applied wax or ceramic sealant (6–12 months)',
      'Faded exterior trim restoration',
      'Full carpet & upholstery steam extraction + headliner spot cleaning',
      'Complete Engine Bay & Trunk degrease and dress',
    ],
    time: '5 – 6+ hours',
    cta: 'Select Showroom Restoration',
    intro: [
      'Showroom Restoration is our top-to-bottom package for vehicles that have seen real use, or that need to look their absolute best before a sale.',
      'The paint gets clay bar decontamination and a machine-applied wax or ceramic sealant that protects for 6 to 12 months. Faded trim is restored, every carpet and seat is steam-extracted, the headliner is spot cleaned, and the engine bay and trunk are degreased and dressed.',
    ],
    idealFor: ['Pre-sale prep', 'Heavily used vehicles', 'Newly purchased used cars', 'Maximum protection'],
    faqs: [
      {
        q: 'What is the difference between Full Detail and Showroom Restoration?',
        a: 'Showroom Restoration adds clay bar decontamination with a longer-lasting machine-applied sealant (6–12 months), trim restoration, full steam extraction of all carpet and upholstery, headliner spot cleaning, and a complete engine bay and trunk degrease.',
      },
      {
        q: 'Will it help my car sell for more?',
        a: 'A vehicle that looks and smells cared for photographs better and makes a stronger first impression on buyers and dealers. Showroom Restoration is built exactly for that.',
      },
    ],
    seo: {
      title: 'Showroom Restoration Detail in Ogden, UT | Clay, Sealant & Steam',
      description:
        'Top-to-bottom auto detail in Ogden, Utah: clay bar, 6–12 month sealant, trim restoration, steam extraction and engine bay. From $320.',
    },
    icon: 'shield',
  },
];

export interface AddOn {
  id: string;
  name: string;
  /** Flat price. null = quoted on arrival. */
  price: number | null;
  priceLabel: string;
  description: string;
  /** Packages that already include this add-on. */
  includedIn: string[];
}

export const addOns: AddOn[] = [
  {
    id: 'steam-extraction',
    name: 'Carpet & Seat Steam Extraction',
    price: 55,
    priceLabel: '+$55',
    description: 'Lift deep dirt, coffee spills, and winter salt stains.',
    includedIn: ['showroom-restoration'],
  },
  {
    id: 'sealant-upgrade',
    name: 'Wax / Paint Sealant Upgrade',
    price: 80,
    priceLabel: '+$80',
    description: 'Add 3–6 months of gloss and UV protection.',
    includedIn: ['full-detail', 'showroom-restoration'],
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Degrease & Dress',
    price: 50,
    priceLabel: '+$50',
    description: 'Safe, spotless under-hood clean and satin finish.',
    includedIn: ['showroom-restoration'],
  },
  {
    id: 'trunk',
    name: 'Trunk Deep Clean',
    price: 25,
    priceLabel: '+$25',
    description: 'Full vacuum and wipe-down of your cargo area.',
    includedIn: ['showroom-restoration'],
  },
  {
    id: 'headlights',
    name: 'Headlight Restoration',
    price: 60,
    priceLabel: '+$60',
    description: 'Clear cloudy, oxidized lenses for better night visibility.',
    includedIn: [],
  },
  {
    id: 'ozone',
    name: 'Ozone Odor Elimination',
    price: 90,
    priceLabel: '+$90',
    description: 'Neutralize smoke, pet, and mildew odors at the source.',
    includedIn: [],
  },
  {
    id: 'pet-hair',
    name: 'Heavy Pet Hair Removal',
    price: null,
    priceLabel: '$50–$80/hr',
    description: 'Add this if your vehicle has embedded pet hair, so we can set aside extra time. Quoted on arrival.',
    includedIn: [],
  },
];

/**
 * The side-by-side table on /services. Each cell is true (included), false
 * (not offered), a short note, or an add-on id: that shows the add-on's price,
 * or a check where the package already includes it.
 */
export type CompareCell = boolean | string | { addOn: string };
export interface CompareRow {
  label: string;
  cells: Record<string, CompareCell>;
}

const each = (express: CompareCell, full: CompareCell, showroom: CompareCell): Record<string, CompareCell> => ({
  'express-refresh': express,
  'full-detail': full,
  'showroom-restoration': showroom,
});
const addOnRow = (label: string, id: string): CompareRow => ({ label, cells: each({ addOn: id }, { addOn: id }, { addOn: id }) });

export const compareGroups: { name: string; rows: CompareRow[] }[] = [
  {
    name: 'Exterior',
    rows: [
      { label: 'Hand wash, microfiber dry and bug rinse', cells: each(true, true, true) },
      { label: 'Wheel faces, tire clean and shine', cells: each(true, true, true) },
      { label: 'Streak-free glass', cells: each(true, true, true) },
      { label: 'Deep wheel barrels and wheel wells', cells: each(false, true, true) },
      { label: 'Wax or paint sealant', cells: each({ addOn: 'sealant-upgrade' }, '3–6 months', '6–12 months') },
      { label: 'Clay bar decontamination', cells: each(false, false, true) },
      { label: 'Faded trim restoration', cells: each(false, false, true) },
    ],
  },
  {
    name: 'Interior',
    rows: [
      { label: 'Full cabin vacuum and door jambs', cells: each(true, true, true) },
      { label: 'Dash, console, cupholders and door panels', cells: each(true, true, true) },
      { label: 'Compressed-air crevice blowout', cells: each(false, true, true) },
      { label: 'Matte UV interior dressing', cells: each(false, true, true) },
      { label: 'Leather cleaning and conditioning', cells: each(false, true, true) },
      { label: 'Light spot stain removal', cells: each(false, true, true) },
      addOnRow('Carpet and seat steam extraction', 'steam-extraction'),
      { label: 'Headliner spot cleaning', cells: each(false, false, true) },
    ],
  },
  {
    name: 'Trunk and engine bay',
    rows: [
      { label: 'Trunk vacuum', cells: each(false, true, true) },
      addOnRow('Trunk degrease and dress', 'trunk'),
      addOnRow('Engine bay degrease and dress', 'engine-bay'),
    ],
  },
];

/**
 * Cancellation and refund policy, word for word as saved in Carson's Square
 * (Appointments → Settings → Payments & cancellations). Square shows it on the
 * booking page and in confirmation emails. If you change it here, change it in
 * Square too (and the reverse), so the two never disagree.
 */
export const squarePolicy = {
  /** Square writes this line itself from the "1 day" cut off time. */
  cutoff: 'We ask that you please reschedule or cancel at least 1 day before the beginning of your appointment.',
  /** Typed into both "Refund policy" (deposit dialog) and "Add to your cancellation policy". */
  terms: [
    'Your deposit is credited in full toward your final bill.',
    'Reschedule 24+ hours ahead and your deposit rolls over at no charge.',
    'Cancellations under 24 hours, or no-shows, forfeit the deposit.',
    'If we move your appointment for severe weather or safety, you get a free reschedule or a full deposit refund.',
  ],
};

/** Short policy list on /book. Same sentences as Square. */
export const depositPolicy = {
  summary: squarePolicy.terms,
};

export const conditionDisclaimer =
  'Prices apply to vehicles in average condition. Heavily soiled interiors, excessive pet hair, or biohazards may require an additional fee—always approved by you before we start.';

export const lowestPrice = Math.min(...packages.map((p) => p.prices.sedan));

export const packageBySlug = (slug: string) => packages.find((p) => p.slug === slug);

/**
 * Price math shared by the booking form (browser) and the booking API (server),
 * so the customer and the email always show the same number.
 */
export function priceFor(input: { packageSlug: string; size: VehicleSize; addOnIds: string[] }) {
  const pkg = packageBySlug(input.packageSlug);
  if (!pkg) return null;
  const base = pkg.prices[input.size] ?? pkg.prices.sedan;
  const lines: { name: string; price: number | null; label: string }[] = [];
  let extras = 0;
  let quotedOnArrival = false;
  for (const a of addOns) {
    if (!input.addOnIds.includes(a.id)) continue;
    if (a.includedIn.includes(pkg.slug)) continue; // already in the package
    if (a.price === null) {
      quotedOnArrival = true;
      lines.push({ name: a.name, price: null, label: a.priceLabel });
    } else {
      extras += a.price;
      lines.push({ name: a.name, price: a.price, label: a.priceLabel });
    }
  }
  return { pkg, base, lines, extras, total: base + extras, quotedOnArrival };
}
