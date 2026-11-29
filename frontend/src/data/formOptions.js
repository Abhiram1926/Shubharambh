/** Options shared by the Contact and Book an Event forms. */
export const eventTypeOptions = [
  'Naming Ceremony',
  'Baby Shower / Seemantham',
  'Birthday Celebration',
  'Engagement',
  'Wedding',
  'Housewarming',
  'Pooja / Homam',
  'College / Cultural Event',
  'Corporate Event',
  'Other',
];

export const eventCategoryOptions = [
  'Traditional & Family Milestones',
  'Pooja & Spiritual Services',
  'Weddings & Celebrations',
  'College & Cultural Events',
  'Corporate Events',
  'Other',
];

export const requiredServiceOptions = [
  { value: 'decoration', label: 'Decoration & Theme Design' },
  { value: 'catering', label: 'Catering & Hospitality' },
  { value: 'pandit', label: 'Pandit / Pooja Arrangements' },
  { value: 'staffing', label: 'Event Staffing' },
  { value: 'venue', label: 'Venue Assistance' },
  { value: 'photography', label: 'Photography Coordination' },
  { value: 'entertainment', label: 'Entertainment / Sound & Lighting' },
  { value: 'full-planning', label: 'Complete Event Planning' },
];

export const budgetRangeOptions = [
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  'Above ₹10,00,000',
  'Not sure yet',
];

/** Maps a service slug (from ?service=) to a booking category. */
export const serviceToCategory = {
  'traditional-family': 'Traditional & Family Milestones',
  spiritual: 'Pooja & Spiritual Services',
  weddings: 'Weddings & Celebrations',
  'grand-celebrations': 'College & Cultural Events',
  corporate: 'Corporate Events',
};

/** Maps a service slug to a pre-ticked "required service". */
export const serviceToRequiredService = {
  spiritual: 'pandit',
  decoration: 'decoration',
  catering: 'catering',
  staffing: 'staffing',
};
