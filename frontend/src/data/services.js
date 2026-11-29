import { images } from './images';

/**
 * SERVICE CATALOGUE (mock data / single source for the frontend)
 * --------------------------------------------------------------
 * `overviewTitle` is used on the homepage cards, `title` on the Services page.
 * `icon` is a lucide-react icon name resolved in components/services/serviceIcons.js.
 * The backend exposes the same shape from GET /api/services.
 */
export const services = [
  {
    id: 'traditional-family',
    slug: 'traditional-family',
    title: 'Traditional & Family Milestones',
    overviewTitle: 'Traditional & Family Events',
    icon: 'Flower2',
    image: images.services.traditional,
    summary: 'Heartfelt family ceremonies planned with respect for every custom.',
    description:
      'From a newborn’s naming ceremony to the first pooja in a new home, we take care of the rituals, décor, food and guests so your family can be fully present for the moment.',
    offerings: [
      'Naming Ceremonies (Namakaranam)',
      'Baby Showers (Seemantham)',
      'Birthday Celebrations',
      'Engagement Ceremonies',
      'Housewarming Ceremonies (Gruhapravesam)',
      'Traditional Pooja Events',
    ],
  },
  {
    id: 'spiritual',
    slug: 'spiritual',
    title: 'Pooja & Spiritual Services',
    overviewTitle: 'Pooja & Spiritual Services',
    icon: 'Sparkles',
    image: images.services.spiritual,
    summary: 'Pandits, homams and complete ritual arrangements, done right.',
    description:
      'We coordinate experienced pandits and purohits, source authentic pooja materials and prepare the ritual space, so every ceremony is conducted correctly and peacefully.',
    offerings: [
      'Experienced Pandits and Purohits',
      'Homams',
      'Poojas and Vratams',
      'Ritual Arrangements',
      'Pooja Materials (Samagri)',
    ],
  },
  {
    id: 'weddings',
    slug: 'weddings',
    title: 'Weddings & Celebrations',
    overviewTitle: 'Weddings & Celebrations',
    icon: 'Heart',
    image: images.services.weddings,
    summary: 'Every wedding function, beautifully connected from start to finish.',
    description:
      'Haldi, mehendi, sangeet, muhurtham and reception — we plan each function as part of one seamless celebration, coordinating venues, vendors, décor and guest experience.',
    offerings: [
      'Wedding Planning & Coordination',
      'Haldi, Mehendi & Sangeet',
      'Muhurtham & Mandap Setup',
      'Reception Events',
      'Anniversary Celebrations',
    ],
  },
  {
    id: 'grand-celebrations',
    slug: 'grand-celebrations',
    title: 'Grand Celebrations',
    overviewTitle: 'College & Cultural Events',
    icon: 'PartyPopper',
    image: images.services.cultural,
    summary: 'High-energy fests, annual days and cultural evenings.',
    description:
      'Stages, sound, lighting, scheduling and crowd flow for college fests, annual days and cultural programmes — managed so organisers can focus on the show.',
    offerings: ['College Fests', 'Annual Days', 'Cultural Events', 'Milestone Parties'],
  },
  {
    id: 'corporate',
    slug: 'corporate',
    title: 'Corporate Events',
    overviewTitle: 'Corporate Events',
    icon: 'Briefcase',
    image: images.services.corporate,
    summary: 'Polished, on-brand events that run exactly to schedule.',
    description:
      'Professional planning for meetings, launches and galas — venue logistics, branding, AV, hospitality and on-ground teams aligned to your company’s standards.',
    offerings: [
      'Corporate Meetings',
      'Product Launches',
      'Annual Galas',
      'Team Building Events',
      'Conferences',
    ],
  },
  {
    id: 'decoration',
    slug: 'decoration',
    title: 'Decoration & Theme Design',
    overviewTitle: 'Decoration & Theme Design',
    icon: 'Palette',
    image: images.services.decoration,
    summary: 'Florals, lighting and themes that set the mood the moment guests arrive.',
    description:
      'Traditional or contemporary, intimate or grand — our design team creates stage, floral and lighting concepts tailored to your occasion, venue and budget.',
    offerings: [
      'Stage Decoration',
      'Floral Arrangements',
      'Lighting Design',
      'Entrance Arches',
      'Customised Themes',
      'Traditional Decorations',
    ],
  },
  {
    id: 'catering',
    slug: 'catering',
    title: 'Catering & Hospitality',
    overviewTitle: 'Catering & Hospitality',
    icon: 'UtensilsCrossed',
    image: images.services.catering,
    summary: 'Thoughtful menus and warm, attentive service for every guest.',
    description:
      'Multi-cuisine menus, live counters and trained service staff, planned around your guest list, dietary needs and traditions.',
    offerings: [
      'Multi-cuisine Catering',
      'Live Food Counters',
      'Professional Servers',
      'Hospitality Management',
    ],
  },
  {
    id: 'staffing',
    slug: 'staffing',
    title: 'Event Staffing & Management',
    overviewTitle: 'Event Staffing & Management',
    icon: 'Users',
    image: images.services.staffing,
    summary: 'Coordinators and crew who keep every detail moving.',
    description:
      'Dedicated coordinators, trained event workers and guest-management teams who handle the on-ground details from setup to send-off.',
    offerings: [
      'Event Coordinators',
      'Event Workers',
      'Guest Management',
      'Complete Event Support',
    ],
  },
];
