/**
 * Tiny dependency-free validation toolkit.
 * A schema maps field names to rule objects; `validate(schema, input)`
 * returns { value, errors } where `value` contains only known, sanitised fields.
 *
 * Rule options: type ('string'|'email'|'phone'|'date'|'integer'|'boolean'|'array'|'enum'),
 * required, min, max, minLength, maxLength, values (enum), items (enum for arrays),
 * futureOnly (date), label.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_PHONE_RE = /^[6-9]\d{9}$/;

const isEmpty = (v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0);

export function normalisePhone(value) {
  return String(value)
    .replace(/[\s()-]/g, '')
    .replace(/^(\+91|91|0)(?=\d{10}$)/, '');
}

function checkField(rule, raw) {
  const label = rule.label || 'This field';
  if (isEmpty(raw)) {
    return rule.required ? { error: `${label} is required.` } : { value: undefined };
  }

  switch (rule.type) {
    case 'email': {
      const v = String(raw).trim().toLowerCase();
      if (!EMAIL_RE.test(v) || v.length > 254) return { error: `${label} must be a valid email address.` };
      return { value: v };
    }
    case 'phone': {
      const v = normalisePhone(raw);
      if (!INDIAN_PHONE_RE.test(v)) return { error: `${label} must be a valid 10-digit Indian mobile number.` };
      return { value: v };
    }
    case 'date': {
      const d = new Date(raw);
      if (Number.isNaN(d.getTime())) return { error: `${label} must be a valid date.` };
      if (rule.futureOnly) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (d < today) return { error: `${label} must be today or in the future.` };
      }
      return { value: d };
    }
    case 'integer': {
      const n = Number(raw);
      if (!Number.isInteger(n)) return { error: `${label} must be a whole number.` };
      if (rule.min !== undefined && n < rule.min) return { error: `${label} must be at least ${rule.min}.` };
      if (rule.max !== undefined && n > rule.max) return { error: `${label} must be at most ${rule.max}.` };
      return { value: n };
    }
    case 'boolean':
      return { value: raw === true || raw === 'true' };
    case 'enum': {
      const v = String(raw).trim();
      if (!rule.values.includes(v)) return { error: `${label} has an invalid value.` };
      return { value: v };
    }
    case 'array': {
      if (!Array.isArray(raw)) return { error: `${label} must be a list.` };
      const items = [...new Set(raw.map((x) => String(x).trim()))];
      if (rule.items && items.some((x) => !rule.items.includes(x))) return { error: `${label} contains an invalid option.` };
      if (rule.maxItems && items.length > rule.maxItems) return { error: `${label} has too many items.` };
      return { value: items };
    }
    case 'string':
    default: {
      if (typeof raw !== 'string' && typeof raw !== 'number') return { error: `${label} must be text.` };
      const v = String(raw).trim();
      if (rule.minLength && v.length < rule.minLength) return { error: `${label} must be at least ${rule.minLength} characters.` };
      if (rule.maxLength && v.length > rule.maxLength) return { error: `${label} must be at most ${rule.maxLength} characters.` };
      return { value: v };
    }
  }
}

export function validate(schema, input = {}) {
  const value = {};
  const errors = {};
  for (const [field, rule] of Object.entries(schema)) {
    const result = checkField(rule, input[field]);
    if (result.error) errors[field] = result.error;
    else if (result.value !== undefined) value[field] = result.value;
  }
  return { value, errors: Object.keys(errors).length ? errors : null };
}
