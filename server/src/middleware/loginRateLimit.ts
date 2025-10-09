import rateLimit from 'express-rate-limit';

export const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 10, // 10 attempts per 15 min per user+ip
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => {
    const ip = req.ip || req.headers['x-forwarded-for']?.toString() || 'unknown';
    // assuming body has 'email' or 'username'
    const userKey = (req.body?.email || req.body?.username || 'nouser').toLowerCase();
    return `${userKey}|${ip}`;
  },
  message: { error: 'Too many login attempts. Try again later.', code: 'ERR_LOGIN_BRUTE' },
});