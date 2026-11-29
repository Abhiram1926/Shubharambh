/**
 * Consistent response envelope used by every endpoint:
 * { success: boolean, message?: string, data?: any, meta?: object, errors?: object }
 */
export function sendSuccess(res, { statusCode = 200, message, data, meta } = {}) {
  const body = { success: true };
  if (message) body.message = message;
  if (data !== undefined) body.data = data;
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
}
