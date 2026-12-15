import { business, replyBy } from './business';
import { conditionDisclaimer, packages, squarePolicy } from './services';

/** General FAQs (home + /faq). Rendered with FAQPage structured data. */
export const faqs: { q: string; a: string }[] = [
  {
    q: 'How much does a detail cost?',
    a: 'Pricing is upfront and based on vehicle size: Express Refresh starts at $110, Full Detail at $220, and Showroom Restoration at $320 for a sedan or coupe. Midsize SUVs/trucks and large SUVs/minivans are listed right on each package. No surprise fees.',
  },
  {
    q: 'Which package should I choose?',
    a: 'Express Refresh is a thorough reset for well-maintained vehicles. Full Detail is our most popular complete interior and exterior deep clean. Showroom Restoration is for heavily used vehicles or pre-sale prep with maximum protection.',
  },
  {
    q: 'Do you come to me, or do I drop off?',
    a: business.serviceModes.mobile
      ? `Both options are available. Choose mobile service and we come to your home or work in ${business.counties.join(' and ')}, or choose drop-off when you book.`
      : `Right now every detail is drop-off at our ${business.address.city} garage. We send you the address when we confirm your appointment.${business.mobileComingSoon.enabled ? ` Mobile detailing is coming${business.mobileComingSoon.eta ? ` ${business.mobileComingSoon.eta}` : ' soon'}; join the waitlist on our service area page and you will be first to know.` : ''}`,
  },
  {
    q: 'What areas do you serve?',
    a: `${business.serviceAreas.slice(0, 8).join(', ')} and the surrounding Northern Utah area. Not sure if you are in range? Just ask when you book.`,
  },
  {
    q: 'How do I book and is there a deposit?',
    a: `Book online in about a minute: pick your package and vehicle size, then choose an open time on our secure scheduler. A deposit holds your spot (${packages.map((p) => `$${p.deposit} for ${p.name}`).join(', ')}) and is credited in full toward your final bill.`,
  },
  {
    q: 'Can I get a quote from photos first?',
    a: `Yes. Use the free photo quote on our website: send a few pictures of your vehicle, tell us what you want done, and we will ${replyBy} you a confirmed price, usually the same day. It is the best option for heavy pet hair, stains or anything you are unsure about.`,
  },
  {
    q: 'What if I need to reschedule or cancel?',
    a: [squarePolicy.cutoff, ...squarePolicy.terms.slice(1)].join(' '),
  },
  {
    q: 'What if my vehicle is really dirty?',
    a: conditionDisclaimer,
  },
  {
    q: 'Is it safe for my paint and interior?',
    a: 'Yes. We use hand-wash methods, clean microfiber and products that are safe for all finishes, including ceramic-coated paint, leather, and matte or piano-black trim.',
  },
  {
    q: 'What is your satisfaction guarantee?',
    a: 'We walk around the vehicle with you when we are done. If anything is not right, tell us and we will make it right. That is our 100% Satisfaction Guarantee.',
  },
  {
    q: 'What if the weather is bad?',
    a: business.serviceModes.mobile
      ? 'If rain, snow or freezing temperatures would affect a mobile appointment, we will reach out to reschedule at no charge.'
      : 'We work indoors in our garage, so weather rarely affects an appointment. If snow or ice makes the roads unsafe, we will reach out to reschedule at no charge.',
  },
  {
    q: 'How should I prepare my vehicle?',
    a: 'Please remove personal items and valuables, especially from seats, the console and the trunk. Leave child car seats in place if you want them cleaned, and mention it in your booking notes.',
  },
];
