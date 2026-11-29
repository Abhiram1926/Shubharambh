import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

const limiterResponse = (message) => ({ success: false, message });

/** Generous limit for the whole API. */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 500,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: limiterResponse('Too many requests. Please try again shortly.'),
});

/** Stricter limit for public form submissions. */
export const formLimiter = rateLimit({
  windowMs: env.formRateLimit.windowMs,
  limit: env.formRateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: limiterResponse('Too many submissions from this device. Please try again later.'),
});

/** Slows down password guessing. */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: limiterResponse('Too many sign-in attempts. Please try again later.'),
});

/**
 * Strips keys starting with "$" or containing "." from request bodies and
 * queries to prevent MongoDB operator injection.
 */
export function sanitizeInput(req, _res, next) {
  const clean = (value) => {
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === 'object') {
      return Object.fromEntries(
        Object.entries(value)
          .filter(([key]) => !key.startsWith('$') && !key.includes('.'))
          .map(([key, v]) => [key, clean(v)]),
      );
    }
    return value;
  };
  if (req.body) req.body = clean(req.body);
  // req.query is a getter in some Express versions; mutate in place.
  if (req.query) {
    for (const key of Object.keys(req.query)) {
      if (key.startsWith('$') || key.includes('.')) delete req.query[key];
      else req.query[key] = clean(req.query[key]);
    }
  }
  next();
}
