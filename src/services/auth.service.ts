import prisma from '../lib/prisma.js';
import { hashPassword, comparePassword } from '../lib/password.js';
import { signToken } from '../lib/jwt.js';

interface LoginInput {
  email: string;
  password: string;
}

interface RegisterInput {
  email: string;
  password: string;
  name: string;
  role: 'ADMIN' | 'USER';
}

/**
 * Autenticación: login
 */
export async function loginService({ email, password }: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Credenciales inválidas');

  const isValid = await comparePassword(password, user.password);
  if (!isValid) throw new Error('Credenciales inválidas');

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { user, token };
}

/**
 * Registro de usuario
 */
export async function registerService({ email, password, name, role }: RegisterInput) {
  const hashedPassword = await hashPassword(password);

  try {
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role,
      },
    });

    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return { user, token };
  } catch (err: any) {
    if (err.code === 'P2002') {
      // Violación de unicidad (email duplicado)
      throw new Error('Email ya registrado');
    }
    throw err;
  }
}
