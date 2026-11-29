import { Router } from 'express';
import { getGallery, getPackages, getServices, getTestimonials } from '../controllers/catalogController.js';

/** Public, read-only website content. Mounted at /api. */
const router = Router();

router.get('/services', getServices);
router.get('/packages', getPackages);
router.get('/gallery', getGallery);
router.get('/testimonials', getTestimonials);

export default router;
