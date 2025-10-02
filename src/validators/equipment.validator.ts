import { body } from 'express-validator';

export const createEquipmentValidators = [
  body('serialNumber').notEmpty().withMessage('serialNumber requerido'),
  body('brand').notEmpty().withMessage('brand requerido'),
  body('model').notEmpty().withMessage('model requerido'),
  body('type').notEmpty().withMessage('type requerido')
];
