import prisma from '../src/lib/prisma.js';
import { hashPassword } from '../src/lib/password.js';

async function main() {
  const email = process.env.ADMIN_EMAIL!;
  const pass = process.env.ADMIN_PASSWORD!;
  const hashed = await hashPassword(pass);
  const exists = await prisma.user.findUnique({ where: { email } });
  if (!exists) {
    await prisma.user.create({
      data: { email, name: 'Admin', password: hashed, role: 'ADMIN' }
    });
    console.log('Admin creado');
  } else {
    console.log('Admin ya existe');
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
