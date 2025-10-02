import dotenv from 'dotenv';

dotenv.config();

// Desestructuramos las variables de entorno
const {
  PORT,
  NODE_ENV,
  DATABASE_URL,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
} = process.env;

export const config = {
  port: PORT || 4000,
  nodeEnv: NODE_ENV || 'development',
  databaseUrl: DATABASE_URL || '',
  jwtSecret: JWT_SECRET || 'dev_secret',
  jwtExpiresIn: JWT_EXPIRES_IN || '1h',
  adminEmail: ADMIN_EMAIL || 'admin@formotex.local',
  adminPassword: ADMIN_PASSWORD || 'Admin123!',
};

// Validaciones básicas
if (!config.databaseUrl) {
  throw new Error('Falta configurar DATABASE_URL en el archivo .env');
}
if (!config.jwtSecret) {
  throw new Error('Falta configurar JWT_SECRET en el archivo .env');
}
