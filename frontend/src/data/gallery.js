import { images } from './images';

/**
 * GALLERY (mock data)
 * --------------------------------------------------------------
 * IMPORTANT: every item below is SAMPLE INSPIRATION from royalty-free stock
 * photography — NOT a completed SHUBHARAMBH project. `isSample: true` makes
 * the UI label it clearly. Set it to false only for your own real events.
 * `aspect` controls the masonry tile shape: 'portrait' | 'landscape' | 'square'.
 */
export const galleryCategories = [
  { id: 'all', label: 'All' },
  { id: 'traditional', label: 'Traditional Events' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'corporate', label: 'Corporate Events' },
  { id: 'cultural', label: 'Cultural Events' },
  { id: 'decorations', label: 'Decorations' },
  { id: 'catering', label: 'Catering' },
];

const item = (id, title, category, aspect) => ({ id, title, category, aspect, image: images.gallery[id], isSample: true });

export const galleryItems = [
  item('g02', 'Floral mandap in a heritage venue', 'weddings', 'portrait'),
  item('g01', 'Kalash ritual preparations', 'traditional', 'landscape'),
  item('g07', 'Haldi ceremony styling', 'decorations', 'landscape'),
  item('g03', 'Conference stage setup', 'corporate', 'landscape'),
  item('g05', 'Marigold arrangements', 'decorations', 'square'),
  item('g06', 'Traditional festive menu', 'catering', 'portrait'),
  item('g04', 'Festival evening crowd', 'cultural', 'square'),
  item('g13', 'Mehndi celebration details', 'weddings', 'portrait'),
  item('g15', 'Sacred water ritual', 'traditional', 'landscape'),
  item('g09', 'Ring ceremony moment', 'weddings', 'landscape'),
  item('g10', 'Buffet & food counters', 'catering', 'landscape'),
  item('g11', 'Live performance night', 'cultural', 'landscape'),
  item('g14', 'Haldi celebrations', 'traditional', 'portrait'),
  item('g08', 'Ambient event lighting', 'decorations', 'landscape'),
  item('g12', 'Corporate gathering', 'corporate', 'square'),
  item('g16', 'Wedding rituals up close', 'weddings', 'square'),
  item('g17', 'College day celebrations', 'cultural', 'landscape'),
  item('g18', 'Reception table décor', 'decorations', 'portrait'),
  item('g19', 'Blessings at the haldi', 'traditional', 'landscape'),
  item('g20', 'Plated dining service', 'catering', 'square'),
  item('g21', 'Pre-wedding rituals', 'weddings', 'landscape'),
];
