import { apiClient, mockResponse } from './apiClient';
import { apiConfig, ENDPOINTS } from './apiConfig';
import { services as mockServices } from '@/data/services';
import { packages as mockPackages } from '@/data/packages';
import { galleryItems as mockGallery } from '@/data/gallery';
import { testimonials as mockTestimonials } from '@/data/testimonials';

/**
 * Read-only catalogue data (services, packages, gallery, testimonials).
 * In mock mode, local data files are returned. In live mode, the backend is
 * called; if it is unreachable, the site falls back to local data so visitors
 * still see a complete website.
 */
async function fetchWithFallback(endpoint, fallback) {
  if (apiConfig.useMock) return mockResponse(fallback);
  try {
    const data = await apiClient.get(endpoint);
    return Array.isArray(data) ? data : fallback;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn(`[catalog] ${endpoint} unavailable, using local data.`, error.message);
    }
    return fallback;
  }
}

export const catalogService = {
  getServices: () => fetchWithFallback(ENDPOINTS.services, mockServices),
  getPackages: () => fetchWithFallback(ENDPOINTS.packages, mockPackages),
  getGallery: () => fetchWithFallback(ENDPOINTS.gallery, mockGallery),
  getTestimonials: () => fetchWithFallback(ENDPOINTS.testimonials, mockTestimonials),
};
