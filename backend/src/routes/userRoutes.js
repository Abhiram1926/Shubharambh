import { Router } from 'express';
import { listUsers } from '../controllers/userController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, authorize('admin'), listUsers);

export default router;
