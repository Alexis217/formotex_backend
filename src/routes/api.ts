import { Router } from 'express';
import authRoutes from './auth.routes.js';
import equipmentRoutes from './equipments.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/equipments', equipmentRoutes);

export default router;
