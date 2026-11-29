/**
 * Central brand and contact configuration.
 * Contact values are read from environment variables so that real details are
 * never hard-coded. Until they are set, clearly marked placeholders are shown.
 */
const env = import.meta.env;

const placeholder = (value, fallback) => (value && value.trim() ? value.trim() : fallback);

export const siteConfig = {
  name: 'SHUBHARAMBH Events',
  shortName: 'SHUBHARAMBH',
  tagline: 'All Your Services at One Place',
  launchYear: 2027,
  siteUrl: placeholder(env.VITE_SITE_URL, 'http://localhost:5173'),
  defaultDescription:
    'SHUBHARAMBH Events plans traditional ceremonies, weddings, poojas, corporate and cultural events — decoration, catering, staffing and complete coordination, all in one place.',

  contact: {
    phone: placeholder(env.VITE_CONTACT_PHONE, ''),
    email: placeholder(env.VITE_CONTACT_EMAIL, ''),
    address: placeholder(env.VITE_CONTACT_ADDRESS, ''),
    whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
    // Shown wherever a value above is not configured yet.
    placeholders: {
      phone: '+91 XXXXX XXXXX (to be announced)',
      email: 'hello@yourdomain.com (to be announced)',
      address: 'Business location to be announced',
    },
    hours: 'Monday – Saturday, 9:00 AM – 8:00 PM (proposed)',
  },

  // Replace `href` values with real profile links once accounts are created.
  social: [
    { id: 'instagram', label: 'Instagram', href: '#' },
    { id: 'facebook', label: 'Facebook', href: '#' },
    { id: 'youtube', label: 'YouTube', href: '#' },
    { id: 'linkedin', label: 'LinkedIn', href: '#' },
  ],
};

/** Returns the configured value or its placeholder text, plus a flag. */
export function getContactDetail(key) {
  const value = siteConfig.contact[key];
  return value
    ? { value, isPlaceholder: false }
    : { value: siteConfig.contact.placeholders[key], isPlaceholder: true };
}
