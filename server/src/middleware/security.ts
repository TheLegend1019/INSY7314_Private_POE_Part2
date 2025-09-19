import helmet from 'helmet';
import hpp from 'hpp';
import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';
import cors from 'cors';
import type { NextFunction, Request, Response, RequestHandler } from 'express';

const corsOrigins = (process.env.CORS_ORIGIN || '').split(',').filter(Boolean);

export const corsMiddleware = cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (corsOrigins.includes(origin)) return cb(null, true);
    return cb(new Error('CORS blocked'));
  },
  credentials: false
});

export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
      upgradeInsecureRequests: []
    }
  },
  referrerPolicy: { policy: 'no-referrer' },
  frameguard: { action: 'deny' },
  hsts: { maxAge: 31536000, includeSubDomains: true }
});

export const hppMiddleware = hpp();

export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});

export const slowDowner = slowDown({ windowMs: 15 * 60 * 1000, delayAfter: 50, delayMs: 250 });

export const enforceHttps: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') return next();
  const host = req.headers.host;
  return res.redirect(301, `https://${host}${req.originalUrl}`);
};

export const permissionsPolicy: RequestHandler = (_req: Request, res: Response, next: NextFunction) => {
  // Minimal, restrictive Permissions-Policy
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), fullscreen=(), autoplay=()');
  next();
};

// Targeted limiter for login route to reduce brute force attempts
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: any) => `${req.ip}:${(req.body && req.body.username) || ''}`,
});
