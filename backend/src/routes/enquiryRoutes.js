import { Router } from 'express';
import { createEnquiry, deleteEnquiry, getEnquiry, listEnquiries, updateEnquiry } from '../controllers/enquiryController.js';
import { authorize, protect } from '../middleware/auth.js';
import { formLimiter } from '../middleware/security.js';
import { honeypot, validateObjectId, validateRequest } from '../middleware/validate.js';
import { createEnquirySchema, listEnquiryQuerySchema, updateEnquirySchema } from '../validators/enquiryValidator.js';

const router = Router();

// Public: website booking-request form
router.post('/', formLimiter, honeypot(), validateRequest(createEnquirySchema), createEnquiry);

// Protected: enquiry management
router.get('/', protect, authorize('admin', 'staff'), validateRequest(listEnquiryQuerySchema, 'query'), listEnquiries);
router.get('/:id', protect, authorize('admin', 'staff'), validateObjectId(), getEnquiry);
router.put('/:id', protect, authorize('admin', 'staff'), validateObjectId(), validateRequest(updateEnquirySchema), updateEnquiry);
router.delete('/:id', protect, authorize('admin'), validateObjectId(), deleteEnquiry);

export default router;
