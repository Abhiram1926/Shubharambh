/**
 * PACKAGES (mock data / single source for the frontend)
 * --------------------------------------------------------------
 * Prices are intentionally NOT listed. `pricing.label` is what customers see.
 * When real prices are finalised, set `pricing.amount` (number, INR) and
 * `pricing.label` (e.g. "Starting from ₹X") — the card renders whatever is here.
 */
export const packages = [
  {
    id: 'essential',
    name: 'Essential Celebration',
    tagline: 'For intimate gatherings',
    description:
      'The core essentials for smaller family functions and poojas — planned neatly, without the stress.',
    idealFor: ['Poojas', 'Birthdays', 'Naming ceremonies'],
    included: [
      'Event planning consultation',
      'Basic stage & floral décor',
      'Coordination on the event day',
      'Vendor recommendations',
    ],
    pricing: { amount: null, label: 'Request a Custom Quote' },
    featured: false,
  },
  {
    id: 'classic',
    name: 'Classic Celebration',
    tagline: 'For family milestones',
    description:
      'A complete, well-rounded package for family celebrations with décor, food and coordination handled together.',
    idealFor: ['Housewarmings', 'Baby showers', 'Engagements'],
    included: [
      'Everything in Essential',
      'Themed décor & entrance setup',
      'Catering coordination',
      'Pandit / ritual arrangements on request',
      'Dedicated event coordinator',
    ],
    pricing: { amount: null, label: 'Request a Custom Quote' },
    featured: false,
  },
  {
    id: 'premium',
    name: 'Premium Celebration',
    tagline: 'Our most requested',
    description:
      'Elevated design and full-service hospitality for celebrations where every detail should feel considered.',
    idealFor: ['Weddings', 'Receptions', 'Milestone parties'],
    included: [
      'Everything in Classic',
      'Custom theme & lighting design',
      'Multi-cuisine catering with live counters',
      'Guest management & hospitality staff',
      'Photography & entertainment coordination',
    ],
    pricing: { amount: null, label: 'Request a Custom Quote' },
    featured: true,
  },
  {
    id: 'royal',
    name: 'Royal Celebration',
    tagline: 'Grand, end-to-end',
    description:
      'A fully bespoke experience — from first concept to final farewell — with a dedicated planning team.',
    idealFor: ['Grand weddings', 'Corporate galas', 'Large cultural events'],
    included: [
      'Everything in Premium',
      'Bespoke concept & venue styling',
      'Multi-day, multi-function planning',
      'Dedicated planning team',
      'Vendor & logistics management',
      'Priority on-ground support',
    ],
    pricing: { amount: null, label: 'Request a Custom Quote' },
    featured: false,
  },
];
