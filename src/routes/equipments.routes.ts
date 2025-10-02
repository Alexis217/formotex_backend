import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { ensureRole } from '../middlewares/role.middleware.js';
import { createEquipment, getEquipments, getEquipmentById } from '../controllers/equipment.controller.js';
import { createEquipmentValidators } from '../validators/equipment.validator.js';
import { validationMiddleware } from '../middlewares/validation.middleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getEquipments);
router.get('/:id', getEquipmentById);

// Crear equipo -> admin solo
router.post('/',
  ensureRole('ADMIN'),
  createEquipmentValidators,
  validationMiddleware,
  createEquipment
);

export default router;
