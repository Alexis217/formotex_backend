import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../lib/jwt.js';

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.header('Authorization');

  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token' });
  }

  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token malformado' });

  try {
    const payload = verifyToken(token) as { id: string; role?: string };
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido' });
  }
}
