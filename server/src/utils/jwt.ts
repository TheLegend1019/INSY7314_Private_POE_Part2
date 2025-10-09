import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'change_me';

export interface JwtPayloadBase { sub: string; role: string; }

export function signAccessToken(payload: JwtPayloadBase, expiresIn = '10m') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as jwt.SignOptions);
}

export function signRefreshToken(payload: (JwtPayloadBase & { jti: string }) & Partial<{ ip: string; ua: string }>, expiresIn = '7d') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as jwt.SignOptions);
}

export function verifyToken<T = any>(token: string): T {
  return jwt.verify(token, JWT_SECRET) as T;
}

export function generateJti() {
  return crypto.randomBytes(16).toString('hex');
}
