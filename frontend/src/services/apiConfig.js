/**
 * CENTRALISED API CONFIGURATION
 * --------------------------------------------------------------
 * The only place in the frontend that knows where the backend lives.
 * Components never build URLs themselves — they call functions in
 * src/services/*Service.js, which use these values.
 */
const env = import.meta.env;

const baseUrl = (env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const apiConfig = {
  baseUrl,
  // Mock mode is ON when explicitly requested or when no backend URL is set.
  useMock: env.VITE_USE_MOCK_API === 'true' || !baseUrl,
  timeoutMs: Number(env.VITE_API_TIMEOUT_MS) || 12000,
  // Simulated latency for mock responses, so loading states are visible.
  mockLatencyMs: 650,
};

export const ENDPOINTS = {
  services: '/services',
  packages: '/packages',
  gallery: '/gallery',
  testimonials: '/testimonials',
  enquiries: '/enquiries',
  contact: '/contact',
  health: '/health',
};
