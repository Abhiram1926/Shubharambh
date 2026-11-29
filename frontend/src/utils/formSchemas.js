import {
  email,
  futureDate,
  indianPhone,
  maxLength,
  minLength,
  personName,
  positiveInteger,
  required,
} from './validators';

/** Contact page form. */
export const contactInitialValues = {
  fullName: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  eventLocation: '',
  budget: '',
  message: '',
  website: '', // honeypot — must stay empty
};

export const contactSchema = {
  fullName: [required('Full name'), minLength(2, 'Full name'), maxLength(80, 'Full name'), personName()],
  phone: [required('Phone number'), indianPhone()],
  email: [required('Email address'), email()],
  eventType: [required('Event type', 'Please select an event type.')],
  eventDate: [futureDate()],
  guestCount: [positiveInteger('Guest count', { min: 1, max: 100000 })],
  eventLocation: [maxLength(120, 'Event location')],
  message: [maxLength(1500, 'Additional requirements')],
};

/** Book an Event form. */
export const bookingInitialValues = {
  customerName: '',
  mobile: '',
  email: '',
  eventCategory: '',
  eventDate: '',
  venue: '',
  guestCount: '',
  services: [],
  budgetRange: '',
  notes: '',
  packageId: '',
  consent: false,
  website: '', // honeypot
};

export const bookingSchema = {
  customerName: [required('Your name'), minLength(2, 'Your name'), maxLength(80, 'Your name'), personName()],
  mobile: [required('Mobile number'), indianPhone()],
  email: [required('Email'), email()],
  eventCategory: [required('Event category', 'Please select an event category.')],
  eventDate: [required('Event date'), futureDate()],
  venue: [required('Event venue / city'), maxLength(150, 'Event venue')],
  guestCount: [required('Number of guests'), positiveInteger('Number of guests', { min: 1, max: 100000 })],
  services: [required('Services', 'Please choose at least one service.')],
  notes: [maxLength(1500, 'Additional notes')],
  consent: [(v) => (v ? '' : 'Please agree so we can contact you about this enquiry.')],
};
