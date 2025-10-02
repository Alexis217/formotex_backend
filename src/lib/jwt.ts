import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { config } from '../config/config.js';

const SECRET: Secret = config.jwtSecret || 'dev_secret';
const EXPIRES: string | number = config.jwtExpiresIn || '1h';

export function signToken(payload: object) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES } as SignOptions);
}

export function verifyToken(token: string) {
  return jwt.verify(token, SECRET);
}
