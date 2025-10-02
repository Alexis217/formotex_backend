import { Router } from 'express';
import { login, register } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { ensureRole } from '../middlewares/role.middleware.js';
import { validationMiddleware } from '../middlewares/validation.middleware.js';
import { loginValidators, registerValidators } from '../validators/auth.validator.js';

const router = Router();

// Login público
router.post('/login', loginValidators, validationMiddleware, login);

// Register -> solo admin
router.post('/register', authMiddleware, ensureRole('ADMIN'), registerValidators, validationMiddleware, register);

export default router;
