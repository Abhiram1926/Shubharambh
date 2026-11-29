import { Router } from 'express';
import { login, me } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { authLimiter } from '../middleware/security.js';
import { validateRequest } from '../middleware/validate.js';
import { loginSchema } from '../validators/authValidator.js';

const router = Router();

router.post('/login', authLimiter, validateRequest(loginSchema), login);
router.get('/me', protect, me);

export default router;
