import { Router } from 'express';
import { createContactMessage, listContactMessages } from '../controllers/contactController.js';
import { authorize, protect } from '../middleware/auth.js';
import { formLimiter } from '../middleware/security.js';
import { honeypot, validateRequest } from '../middleware/validate.js';
import { contactSchema } from '../validators/contactValidator.js';

const router = Router();

router.post('/', formLimiter, honeypot(), validateRequest(contactSchema), createContactMessage);
router.get('/', protect, authorize('admin', 'staff'), listContactMessages);

export default router;
