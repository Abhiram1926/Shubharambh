import { BUDGET_RANGES, ENQUIRY_STATUSES, EVENT_CATEGORIES, REQUIRED_SERVICES } from '../models/constants.js';

export const createEnquirySchema = {
  customerName: { type: 'string', required: true, minLength: 2, maxLength: 80, label: 'Customer name' },
  mobile: { type: 'phone', required: true, label: 'Mobile number' },
  email: { type: 'email', required: true, label: 'Email' },
  eventCategory: { type: 'enum', values: EVENT_CATEGORIES, required: true, label: 'Event category' },
  eventDate: { type: 'date', required: true, futureOnly: true, label: 'Event date' },
  venue: { type: 'string', required: true, maxLength: 150, label: 'Event venue' },
  guestCount: { type: 'integer', required: true, min: 1, max: 100000, label: 'Number of guests' },
  services: { type: 'array', required: true, items: REQUIRED_SERVICES, maxItems: REQUIRED_SERVICES.length, label: 'Required services' },
  budgetRange: { type: 'enum', values: BUDGET_RANGES, label: 'Budget range' },
  packageId: { type: 'string', maxLength: 50, label: 'Package' },
  notes: { type: 'string', maxLength: 1500, label: 'Additional notes' },
};

/** Admin update: only workflow fields may change, never customer-submitted data. */
export const updateEnquirySchema = {
  status: { type: 'enum', values: ENQUIRY_STATUSES, label: 'Status' },
  internalNotes: { type: 'string', maxLength: 3000, label: 'Internal notes' },
};

export const listEnquiryQuerySchema = {
  status: { type: 'enum', values: ENQUIRY_STATUSES, label: 'Status' },
  page: { type: 'integer', min: 1, max: 10000, label: 'Page' },
  limit: { type: 'integer', min: 1, max: 100, label: 'Limit' },
  search: { type: 'string', maxLength: 80, label: 'Search' },
};
