/** Shared enums — keep in sync with frontend/src/data/formOptions.js */
export const USER_ROLES = ['admin', 'staff', 'customer'];

export const ENQUIRY_STATUSES = ['new', 'contacted', 'proposal_sent', 'confirmed', 'completed', 'cancelled'];

export const EVENT_CATEGORIES = [
  'Traditional & Family Milestones',
  'Pooja & Spiritual Services',
  'Weddings & Celebrations',
  'College & Cultural Events',
  'Corporate Events',
  'Other',
];

export const REQUIRED_SERVICES = [
  'decoration',
  'catering',
  'pandit',
  'staffing',
  'venue',
  'photography',
  'entertainment',
  'full-planning',
];

export const BUDGET_RANGES = [
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  'Above ₹10,00,000',
  'Not sure yet',
];

export const GALLERY_CATEGORIES = ['traditional', 'weddings', 'corporate', 'cultural', 'decorations', 'catering'];

export const MESSAGE_STATUSES = ['new', 'read', 'replied', 'archived'];
