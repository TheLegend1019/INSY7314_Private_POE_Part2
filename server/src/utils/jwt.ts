import * as jwt from 'jsonwebtoken';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';
if (process.env.NODE_ENV === 'production' && JWT_SECRET === 'change_me') {
  throw new Error('Insecure JWT secret in production');
}

export interface JwtPayloadBase { sub: string; role: string; }

export function signAccessToken(payload: JwtPayloadBase, expiresIn: jwt.SignOptions['expiresIn'] = '10m') {
  return jwt.sign(payload as jwt.JwtPayload, JWT_SECRET as jwt.Secret, { expiresIn } as jwt.SignOptions);
}

export function signRefreshToken(payload: (JwtPayloadBase & { jti: string }) & Partial<{ ip: string; ua: string }>, expiresIn: jwt.SignOptions['expiresIn'] = '7d') {
  return jwt.sign(payload as jwt.JwtPayload, JWT_SECRET as jwt.Secret, { expiresIn } as jwt.SignOptions);
}

export function verifyToken<T = any>(token: string): T {
  return jwt.verify(token, JWT_SECRET as jwt.Secret) as T;
}

export function generateJti() {
  return crypto.randomBytes(16).toString('hex');
}
