import mongoose from 'mongoose';
import { validate } from '../utils/validation.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Validates req[source] against a schema. On success, replaces it with the
 * sanitised value (unknown fields are dropped) on req.validated[source].
 */
export const validateRequest =
  (schema, source = 'body') =>
  (req, _res, next) => {
    const { value, errors } = validate(schema, req[source]);
    if (errors) return next(ApiError.badRequest('Please correct the highlighted fields.', errors));
    req.validated = { ...(req.validated || {}), [source]: value };
    return next();
  };

/** Rejects malformed MongoDB ObjectIds in route params before hitting the DB. */
export const validateObjectId =
  (param = 'id') =>
  (req, _res, next) =>
    mongoose.isValidObjectId(req.params[param]) ? next() : next(ApiError.badRequest('Invalid id.'));

/** Silently accepts and discards submissions that filled the honeypot field. */
export const honeypot = (field = 'website') => (req, res, next) => {
  if (req.body && typeof req.body[field] === 'string' && req.body[field].trim() !== '') {
    return res.status(201).json({ success: true, message: 'Received.' });
  }
  return next();
};
