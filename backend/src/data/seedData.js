/**
 * Initial website content for `npm run seed`.
 * Mirrors frontend/src/data/* at project creation. After seeding, manage
 * content in MongoDB (or edit here and re-seed).
 *
 * - Gallery items are SAMPLE INSPIRATION (isSample: true), not SHUBHARAMBH projects.
 * - Testimonials are DEMO placeholders (isDemo: true). Replace with genuine,
 *   consented reviews and set isPublished accordingly.
 * - Packages carry no prices: pricing.label = "Request a Custom Quote".
 */
export const services = [
  {
    "slug": "traditional-family",
    "title": "Traditional & Family Milestones",
    "overviewTitle": "Traditional & Family Events",
    "icon": "Flower2",
    "image": "https://images.pexels.com/photos/9314287/pexels-photo-9314287.jpeg",
    "summary": "Heartfelt family ceremonies planned with respect for every custom.",
    "description": "From a newborn’s naming ceremony to the first pooja in a new home, we take care of the rituals, décor, food and guests so your family can be fully present for the moment.",
    "offerings": [
      "Naming Ceremonies (Namakaranam)",
      "Baby Showers (Seemantham)",
      "Birthday Celebrations",
      "Engagement Ceremonies",
      "Housewarming Ceremonies (Gruhapravesam)",
      "Traditional Pooja Events"
    ],
    "order": 0
  },
  {
    "slug": "spiritual",
    "title": "Pooja & Spiritual Services",
    "overviewTitle": "Pooja & Spiritual Services",
    "icon": "Sparkles",
    "image": "https://images.pexels.com/photos/1911580/pexels-photo-1911580.jpeg",
    "summary": "Pandits, homams and complete ritual arrangements, done right.",
    "description": "We coordinate experienced pandits and purohits, source authentic pooja materials and prepare the ritual space, so every ceremony is conducted correctly and peacefully.",
    "offerings": [
      "Experienced Pandits and Purohits",
      "Homams",
      "Poojas and Vratams",
      "Ritual Arrangements",
      "Pooja Materials (Samagri)"
    ],
    "order": 1
  },
  {
    "slug": "weddings",
    "title": "Weddings & Celebrations",
    "overviewTitle": "Weddings & Celebrations",
    "icon": "Heart",
    "image": "https://images.pexels.com/photos/33417236/pexels-photo-33417236.jpeg",
    "summary": "Every wedding function, beautifully connected from start to finish.",
    "description": "Haldi, mehendi, sangeet, muhurtham and reception — we plan each function as part of one seamless celebration, coordinating venues, vendors, décor and guest experience.",
    "offerings": [
      "Wedding Planning & Coordination",
      "Haldi, Mehendi & Sangeet",
      "Muhurtham & Mandap Setup",
      "Reception Events",
      "Anniversary Celebrations"
    ],
    "order": 2
  },
  {
    "slug": "grand-celebrations",
    "title": "Grand Celebrations",
    "overviewTitle": "College & Cultural Events",
    "icon": "PartyPopper",
    "image": "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4",
    "summary": "High-energy fests, annual days and cultural evenings.",
    "description": "Stages, sound, lighting, scheduling and crowd flow for college fests, annual days and cultural programmes — managed so organisers can focus on the show.",
    "offerings": [
      "College Fests",
      "Annual Days",
      "Cultural Events",
      "Milestone Parties"
    ],
    "order": 3
  },
  {
    "slug": "corporate",
    "title": "Corporate Events",
    "overviewTitle": "Corporate Events",
    "icon": "Briefcase",
    "image": "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    "summary": "Polished, on-brand events that run exactly to schedule.",
    "description": "Professional planning for meetings, launches and galas — venue logistics, branding, AV, hospitality and on-ground teams aligned to your company’s standards.",
    "offerings": [
      "Corporate Meetings",
      "Product Launches",
      "Annual Galas",
      "Team Building Events",
      "Conferences"
    ],
    "order": 4
  },
  {
    "slug": "decoration",
    "title": "Decoration & Theme Design",
    "overviewTitle": "Decoration & Theme Design",
    "icon": "Palette",
    "image": "https://images.pexels.com/photos/6447351/pexels-photo-6447351.jpeg",
    "summary": "Florals, lighting and themes that set the mood the moment guests arrive.",
    "description": "Traditional or contemporary, intimate or grand — our design team creates stage, floral and lighting concepts tailored to your occasion, venue and budget.",
    "offerings": [
      "Stage Decoration",
      "Floral Arrangements",
      "Lighting Design",
      "Entrance Arches",
      "Customised Themes",
      "Traditional Decorations"
    ],
    "order": 5
  },
  {
    "slug": "catering",
    "title": "Catering & Hospitality",
    "overviewTitle": "Catering & Hospitality",
    "icon": "UtensilsCrossed",
    "image": "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg",
    "summary": "Thoughtful menus and warm, attentive service for every guest.",
    "description": "Multi-cuisine menus, live counters and trained service staff, planned around your guest list, dietary needs and traditions.",
    "offerings": [
      "Multi-cuisine Catering",
      "Live Food Counters",
      "Professional Servers",
      "Hospitality Management"
    ],
    "order": 6
  },
  {
    "slug": "staffing",
    "title": "Event Staffing & Management",
    "overviewTitle": "Event Staffing & Management",
    "icon": "Users",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "summary": "Coordinators and crew who keep every detail moving.",
    "description": "Dedicated coordinators, trained event workers and guest-management teams who handle the on-ground details from setup to send-off.",
    "offerings": [
      "Event Coordinators",
      "Event Workers",
      "Guest Management",
      "Complete Event Support"
    ],
    "order": 7
  }
];

export const packages = [
  {
    "key": "essential",
    "name": "Essential Celebration",
    "tagline": "For intimate gatherings",
    "description": "The core essentials for smaller family functions and poojas — planned neatly, without the stress.",
    "idealFor": [
      "Poojas",
      "Birthdays",
      "Naming ceremonies"
    ],
    "included": [
      "Event planning consultation",
      "Basic stage & floral décor",
      "Coordination on the event day",
      "Vendor recommendations"
    ],
    "pricing": {
      "amount": null,
      "label": "Request a Custom Quote"
    },
    "featured": false,
    "order": 0
  },
  {
    "key": "classic",
    "name": "Classic Celebration",
    "tagline": "For family milestones",
    "description": "A complete, well-rounded package for family celebrations with décor, food and coordination handled together.",
    "idealFor": [
      "Housewarmings",
      "Baby showers",
      "Engagements"
    ],
    "included": [
      "Everything in Essential",
      "Themed décor & entrance setup",
      "Catering coordination",
      "Pandit / ritual arrangements on request",
      "Dedicated event coordinator"
    ],
    "pricing": {
      "amount": null,
      "label": "Request a Custom Quote"
    },
    "featured": false,
    "order": 1
  },
  {
    "key": "premium",
    "name": "Premium Celebration",
    "tagline": "Our most requested",
    "description": "Elevated design and full-service hospitality for celebrations where every detail should feel considered.",
    "idealFor": [
      "Weddings",
      "Receptions",
      "Milestone parties"
    ],
    "included": [
      "Everything in Classic",
      "Custom theme & lighting design",
      "Multi-cuisine catering with live counters",
      "Guest management & hospitality staff",
      "Photography & entertainment coordination"
    ],
    "pricing": {
      "amount": null,
      "label": "Request a Custom Quote"
    },
    "featured": true,
    "order": 2
  },
  {
    "key": "royal",
    "name": "Royal Celebration",
    "tagline": "Grand, end-to-end",
    "description": "A fully bespoke experience — from first concept to final farewell — with a dedicated planning team.",
    "idealFor": [
      "Grand weddings",
      "Corporate galas",
      "Large cultural events"
    ],
    "included": [
      "Everything in Premium",
      "Bespoke concept & venue styling",
      "Multi-day, multi-function planning",
      "Dedicated planning team",
      "Vendor & logistics management",
      "Priority on-ground support"
    ],
    "pricing": {
      "amount": null,
      "label": "Request a Custom Quote"
    },
    "featured": false,
    "order": 3
  }
];

export const galleryItems = [
  {
    "title": "Floral mandap in a heritage venue",
    "category": "weddings",
    "aspect": "portrait",
    "image": "https://images.pexels.com/photos/33417236/pexels-photo-33417236.jpeg",
    "isSample": true,
    "order": 0
  },
  {
    "title": "Kalash ritual preparations",
    "category": "traditional",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/1911580/pexels-photo-1911580.jpeg",
    "isSample": true,
    "order": 1
  },
  {
    "title": "Haldi ceremony styling",
    "category": "decorations",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/35457633/pexels-photo-35457633.jpeg",
    "isSample": true,
    "order": 2
  },
  {
    "title": "Conference stage setup",
    "category": "corporate",
    "aspect": "landscape",
    "image": "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    "isSample": true,
    "order": 3
  },
  {
    "title": "Marigold arrangements",
    "category": "decorations",
    "aspect": "square",
    "image": "https://images.pexels.com/photos/6447351/pexels-photo-6447351.jpeg",
    "isSample": true,
    "order": 4
  },
  {
    "title": "Traditional festive menu",
    "category": "catering",
    "aspect": "portrait",
    "image": "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg",
    "isSample": true,
    "order": 5
  },
  {
    "title": "Festival evening crowd",
    "category": "cultural",
    "aspect": "square",
    "image": "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4",
    "isSample": true,
    "order": 6
  },
  {
    "title": "Mehndi celebration details",
    "category": "weddings",
    "aspect": "portrait",
    "image": "https://images.pexels.com/photos/33469015/pexels-photo-33469015.jpeg",
    "isSample": true,
    "order": 7
  },
  {
    "title": "Sacred water ritual",
    "category": "traditional",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/9314287/pexels-photo-9314287.jpeg",
    "isSample": true,
    "order": 8
  },
  {
    "title": "Ring ceremony moment",
    "category": "weddings",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/14144664/pexels-photo-14144664.jpeg",
    "isSample": true,
    "order": 9
  },
  {
    "title": "Buffet & food counters",
    "category": "catering",
    "aspect": "landscape",
    "image": "https://images.unsplash.com/photo-1555244162-803834f70033",
    "isSample": true,
    "order": 10
  },
  {
    "title": "Live performance night",
    "category": "cultural",
    "aspect": "landscape",
    "image": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    "isSample": true,
    "order": 11
  },
  {
    "title": "Haldi celebrations",
    "category": "traditional",
    "aspect": "portrait",
    "image": "https://images.pexels.com/photos/32500047/pexels-photo-32500047.jpeg",
    "isSample": true,
    "order": 12
  },
  {
    "title": "Ambient event lighting",
    "category": "decorations",
    "aspect": "landscape",
    "image": "https://images.unsplash.com/photo-1505236858219-8359eb29e329",
    "isSample": true,
    "order": 13
  },
  {
    "title": "Corporate gathering",
    "category": "corporate",
    "aspect": "square",
    "image": "https://images.unsplash.com/photo-1511578314322-379afb476865",
    "isSample": true,
    "order": 14
  },
  {
    "title": "Wedding rituals up close",
    "category": "weddings",
    "aspect": "square",
    "image": "https://images.pexels.com/photos/4128977/pexels-photo-4128977.jpeg",
    "isSample": true,
    "order": 15
  },
  {
    "title": "College day celebrations",
    "category": "cultural",
    "aspect": "landscape",
    "image": "https://images.unsplash.com/photo-1523580494863-6f3031224c94",
    "isSample": true,
    "order": 16
  },
  {
    "title": "Reception table décor",
    "category": "decorations",
    "aspect": "portrait",
    "image": "https://images.unsplash.com/photo-1478146896981-b80fe463b330",
    "isSample": true,
    "order": 17
  },
  {
    "title": "Blessings at the haldi",
    "category": "traditional",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/7153785/pexels-photo-7153785.jpeg",
    "isSample": true,
    "order": 18
  },
  {
    "title": "Plated dining service",
    "category": "catering",
    "aspect": "square",
    "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    "isSample": true,
    "order": 19
  },
  {
    "title": "Pre-wedding rituals",
    "category": "weddings",
    "aspect": "landscape",
    "image": "https://images.pexels.com/photos/19594072/pexels-photo-19594072.jpeg",
    "isSample": true,
    "order": 20
  }
];

export const testimonials = [
  {
    "quote": "The planning felt calm from the very first call. Every ritual was arranged properly, and our family could simply enjoy the day.",
    "author": "Sample Client",
    "event": "Housewarming Ceremony",
    "isDemo": true,
    "consentReceived": false,
    "isPublished": true,
    "order": 0
  },
  {
    "quote": "Décor, catering and guest coordination were handled by one team, which made a big difference. Everything ran on time.",
    "author": "Sample Client",
    "event": "Wedding Reception",
    "isDemo": true,
    "consentReceived": false,
    "isPublished": true,
    "order": 1
  },
  {
    "quote": "Our annual day needed tight scheduling and a lot of moving parts. Having a single point of contact kept things simple.",
    "author": "Sample Organiser",
    "event": "College Annual Day",
    "isDemo": true,
    "consentReceived": false,
    "isPublished": true,
    "order": 2
  }
];

