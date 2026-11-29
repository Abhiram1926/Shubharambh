import { apiConfig } from './apiConfig';

/** Normalised error thrown by every API call. */
export class ApiError extends Error {
  constructor(message, { status = 0, details = null, isNetworkError = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
    this.isNetworkError = isNetworkError;
  }
}

/**
 * Minimal fetch wrapper: JSON in/out, timeout, consistent errors.
 * Backend responses follow `{ success, data, message, errors }`.
 */
async function request(path, { method = 'GET', body, headers = {}, signal } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), apiConfig.timeoutMs);
  if (signal) signal.addEventListener('abort', () => controller.abort(), { once: true });

  let response;
  try {
    response = await fetch(`${apiConfig.baseUrl}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    const timedOut = error.name === 'AbortError' && !signal?.aborted;
    throw new ApiError(
      timedOut
        ? 'The server took too long to respond. Please try again.'
        : 'We could not reach the server. Please check your connection and try again.',
      { isNetworkError: true },
    );
  } finally {
    clearTimeout(timer);
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    // Non-JSON response; handled below.
  }

  if (!response.ok || payload?.success === false) {
    throw new ApiError(payload?.message || `Request failed (${response.status}).`, {
      status: response.status,
      details: payload?.errors || null,
    });
  }

  return payload?.data ?? payload;
}

export const apiClient = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
};

/** Resolves with `value` after the configured mock latency. */
export function mockResponse(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), apiConfig.mockLatencyMs));
}
