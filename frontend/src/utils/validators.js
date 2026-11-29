/**
 * Small, composable validators. Each returns an error string or ''.
 * Usage: schema = { phone: [required('Phone'), indianPhone()] }
 */
const isEmpty = (v) => v === undefined || v === null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && v.length === 0);

export const required = (label = 'This field', message) => (value) =>
  isEmpty(value) ? message || `${label} is required.` : '';

export const minLength = (min, label = 'This field') => (value) =>
  !isEmpty(value) && String(value).trim().length < min ? `${label} must be at least ${min} characters.` : '';

export const maxLength = (max, label = 'This field') => (value) =>
  !isEmpty(value) && String(value).trim().length > max ? `${label} must be under ${max} characters.` : '';

export const email = () => (value) =>
  !isEmpty(value) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim())
    ? 'Please enter a valid email address.'
    : '';

/** Indian mobile: 10 digits starting 6–9, optionally prefixed with +91 / 91 / 0. */
export const indianPhone = () => (value) => {
  if (isEmpty(value)) return '';
  const digits = String(value).replace(/[\s()-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? '' : 'Please enter a valid 10-digit Indian mobile number.';
};

export const personName = () => (value) =>
  !isEmpty(value) && !/^[\p{L}\s.'-]+$/u.test(String(value).trim()) ? 'Please use letters only.' : '';

export const futureDate = () => (value) => {
  if (isEmpty(value)) return '';
  const chosen = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(chosen.getTime())) return 'Please choose a valid date.';
  return chosen < today ? 'Please choose today or a future date.' : '';
};

export const positiveInteger = (label = 'This value', { min = 1, max = 100000 } = {}) => (value) => {
  if (isEmpty(value)) return '';
  const n = Number(value);
  if (!Number.isInteger(n)) return `${label} must be a whole number.`;
  if (n < min || n > max) return `${label} must be between ${min} and ${max.toLocaleString('en-IN')}.`;
  return '';
};

/** Runs every validator for every field; returns { field: firstErrorOrEmpty }. */
export function validateForm(schema, values) {
  return Object.entries(schema).reduce((acc, [field, rules]) => {
    const firstError = rules.map((rule) => rule(values[field], values)).find(Boolean);
    acc[field] = firstError || '';
    return acc;
  }, {});
}

/** Today's date as YYYY-MM-DD in local time (for <input type="date" min>). */
export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
