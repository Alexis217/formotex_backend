import { body } from 'express-validator';

// Validaciones para login
export const loginValidators = [
  body('email')
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail(),
  body('password')
    .isString()
    .notEmpty()
    .withMessage('La contraseña es requerida'),
];

// Validaciones para register
export const registerValidators = [
  body('email')
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail(),
  body('password')
    .isString()
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres'),
  body('name')
    .isString()
    .notEmpty()
    .withMessage('El nombre es requerido'),
  body('role')
    .isIn(['ADMIN', 'USER'])
    .withMessage('El rol debe ser ADMIN o USER'),
];
