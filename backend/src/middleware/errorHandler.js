import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { logger } from '../utils/logger.js';

export function notFound(req, _res, next) {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

/** Converts every error into the standard JSON envelope. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let error = err;

  if (err.type === 'entity.parse.failed') error = ApiError.badRequest('Request body is not valid JSON.');
  else if (err.type === 'entity.too.large') error = new ApiError(413, 'Request body is too large.');
  else if (err.name === 'ValidationError') {
    const errors = Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v.message]));
    error = ApiError.badRequest('Validation failed.', errors);
  } else if (err.name === 'CastError') error = ApiError.badRequest('Invalid value supplied.');
  else if (err.code === 11000) error = new ApiError(409, 'A record with these details already exists.');

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) logger.error(err);

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && env.isProduction ? 'Something went wrong. Please try again later.' : error.message,
    ...(error.errors && { errors: error.errors }),
    ...(!env.isProduction && statusCode >= 500 && { stack: err.stack }),
  });
}
