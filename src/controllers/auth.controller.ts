import { Request, Response } from 'express';
import prisma from '../lib/prisma.js';
import { comparePassword, hashPassword } from '../lib/password.js';
import { signToken } from '../lib/jwt.js';

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });
  const ok = await comparePassword(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Credenciales inválidas' });
  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({ token });
}

export async function register(req: Request, res: Response) {
  const { email, password, name, role } = req.body;
  const hashed = await hashPassword(password);
  try {
    const user = await prisma.user.create({
      data: { email, password: hashed, name, role }
    });
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (err: any) {
    if (err.code === 'P2002') { // unique constraint
      return res.status(409).json({ message: 'Email ya registrado' });
    }
    throw err;
  }
}
