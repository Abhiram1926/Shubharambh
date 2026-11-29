import { catalogService } from '../services/catalogService.js';
import { GALLERY_CATEGORIES } from '../models/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

/** GET /api/services */
export const getServices = asyncHandler(async (_req, res) => {
  sendSuccess(res, { data: await catalogService.listServices() });
});

/** GET /api/packages */
export const getPackages = asyncHandler(async (_req, res) => {
  sendSuccess(res, { data: await catalogService.listPackages() });
});

/** GET /api/gallery?category=weddings */
export const getGallery = asyncHandler(async (req, res) => {
  const category = GALLERY_CATEGORIES.includes(req.query.category) ? req.query.category : undefined;
  sendSuccess(res, { data: await catalogService.listGallery(category) });
});

/** GET /api/testimonials — published only */
export const getTestimonials = asyncHandler(async (_req, res) => {
  sendSuccess(res, { data: await catalogService.listTestimonials() });
});
