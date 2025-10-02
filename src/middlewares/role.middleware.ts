import { Request, Response, NextFunction } from 'express';

export const ensureRole = (role: 'ADMIN' | 'USER') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user) return res.status(401).json({ message: 'No autenticado' });
    if (user.role !== role) return res.status(403).json({ message: 'Acceso denegado' });
    next();
  };
};
