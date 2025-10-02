import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

export function validationMiddleware(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req).formatWith(err => ({
    field: (err as any).param,
    message: (err as any).msg
  }));

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Errores de validación',
      errors: errors.array()
    });
  }

  next();
}
