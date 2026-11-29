export const contactSchema = {
  fullName: { type: 'string', required: true, minLength: 2, maxLength: 80, label: 'Full name' },
  phone: { type: 'phone', required: true, label: 'Phone number' },
  email: { type: 'email', required: true, label: 'Email address' },
  eventType: { type: 'string', required: true, maxLength: 60, label: 'Event type' },
  eventDate: { type: 'date', futureOnly: true, label: 'Event date' },
  guestCount: { type: 'integer', min: 1, max: 100000, label: 'Guest count' },
  eventLocation: { type: 'string', maxLength: 120, label: 'Event location' },
  budget: { type: 'string', maxLength: 60, label: 'Estimated budget' },
  message: { type: 'string', maxLength: 1500, label: 'Additional requirements' },
};
