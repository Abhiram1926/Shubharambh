/**
 * IMAGE REGISTRY
 * --------------------------------------------------------------
 * Every photograph on the site is referenced from here, so swapping a
 * placeholder for a real SHUBHARAMBH photo is a one-line change.
 *
 * - Remote placeholders: royalty-free photos from Pexels (pexels.com/license)
 *   and Unsplash (unsplash.com/license). `pexels(id)` / `unsplash(id)` build
 *   the base URL; utils/image.js adds responsive sizes automatically.
 * - Your own photos: put files in /public/images and use a path such as
 *   '/images/hero.jpg'.
 *
 * All placeholders are SAMPLE INSPIRATION ONLY — not SHUBHARAMBH projects.
 */

const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;
const unsplash = (id) => `https://images.unsplash.com/photo-${id}`;

// Named library of placeholder photos (re-used across sections below).
const library = {
  mandapFort: pexels(33417236), // floral red mandap in a heritage fort
  kalashRitual: pexels(1911580), // hands holding a kalash during a ceremony
  haldiBride: pexels(35457633), // haldi ceremony with yellow décor
  haldiFamily: pexels(29984888),
  haldiJoy: pexels(32500047),
  haldiBlessing: pexels(7153785),
  sacredWater: pexels(9314287),
  hennaTurmeric: pexels(13273850),
  hennaJewellery: pexels(41254865),
  mehndi: pexels(33469015),
  ringRitual: pexels(4128977),
  ringExchange: pexels(14144664),
  groomPrep: pexels(19594072),
  marigolds: pexels(6447351),
  biryani: pexels(1624487),
  conference: unsplash('1540575467063-178a50c2df87'),
  conferenceCrowd: unsplash('1511578314322-379afb476865'),
  festivalCrowd: unsplash('1501281668745-f7f57925c3b4'),
  concertLights: unsplash('1492684223066-81342ee5ff30'),
  eventLights: unsplash('1505236858219-8359eb29e329'),
  graduation: unsplash('1523580494863-6f3031224c94'),
  buffet: unsplash('1555244162-803834f70033'),
  plating: unsplash('1414235077428-338989a2e8c0'),
  tableDecor: unsplash('1478146896981-b80fe463b330'),
};

export const images = {
  hero: library.mandapFort,
  aboutMain: library.haldiBride,
  aboutSecondary: library.hennaJewellery,
  pageHeroAbout: library.haldiFamily,
  pageHeroServices: library.kalashRitual,
  pageHeroGallery: library.hennaTurmeric,
  pageHeroPackages: library.mehndi,
  pageHeroContact: library.ringRitual,
  pageHeroBook: library.mandapFort,
  finalCta: library.marigolds,

  services: {
    traditional: library.sacredWater,
    spiritual: library.kalashRitual,
    weddings: library.mandapFort,
    cultural: library.festivalCrowd,
    corporate: library.conference,
    decoration: library.marigolds,
    catering: library.biryani,
    staffing: library.conferenceCrowd,
  },

  gallery: {
    g01: library.kalashRitual,
    g02: library.mandapFort,
    g03: library.conference,
    g04: library.festivalCrowd,
    g05: library.marigolds,
    g06: library.biryani,
    g07: library.haldiBride,
    g08: library.eventLights,
    g09: library.ringExchange,
    g10: library.buffet,
    g11: library.concertLights,
    g12: library.conferenceCrowd,
    g13: library.mehndi,
    g14: library.haldiJoy,
    g15: library.sacredWater,
    g16: library.ringRitual,
    g17: library.graduation,
    g18: library.tableDecor,
    g19: library.haldiBlessing,
    g20: library.plating,
    g21: library.groomPrep,
  },
};
