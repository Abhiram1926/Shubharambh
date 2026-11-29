import { Router } from 'express';
import mongoose from 'mongoose';
import authRoutes from './authRoutes.js';
import catalogRoutes from './catalogRoutes.js';
import contactRoutes from './contactRoutes.js';
import enquiryRoutes from './enquiryRoutes.js';
import userRoutes from './userRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    success: true,
    data: { status: 'ok', database: dbStates[mongoose.connection.readyState] || 'unknown', time: new Date().toISOString() },
  });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/enquiries', enquiryRoutes);
router.use('/contact', contactRoutes);
router.use('/', catalogRoutes);

export default router;
