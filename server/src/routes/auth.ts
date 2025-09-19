import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyPassword } from '../utils/bcrypt';
import { generateJti, signAccessToken, signRefreshToken, verifyToken } from '../utils/jwt';
import { validateLogin } from '../middleware/inputValidator';
import { loginRateLimiter } from '../middleware/security';
import { logger } from '../middleware/logging';

const prisma = new PrismaClient();
const router = Router();

function refreshCookieOptions() {
  return {
    httpOnly: true as const,
    secure: true as const,
    sameSite: 'strict' as const,
    path: '/api/auth/refresh',
    maxAge: 7 * 24 * 60 * 60 * 1000
  };
}

router.post('/login', loginRateLimiter, validateLogin, async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await verifyPassword(password, user.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const context = { ip: req.ip, ua: req.headers['user-agent'] || '' };
  const access = signAccessToken({ sub: String(user.id), role: user.role }, '10m');
  const jti = generateJti();
  const refresh = signRefreshToken({ sub: String(user.id), role: user.role, jti, ...context }, '7d');
  res.cookie('refresh_token', refresh, refreshCookieOptions());
  logger.info({ event: 'login', userId: user.id, username: user.username, ip: req.ip }, 'user login');
  res.json({ accessToken: access });
});

router.post('/refresh', async (req, res) => {
  const token = req.cookies?.refresh_token;
  if (!token) return res.status(401).json({ error: 'No refresh token' });
  try {
    const payload = verifyToken<any>(token);
    // Bind IP/UA
    if (payload.ip !== req.ip || payload.ua !== (req.headers['user-agent'] || '')) {
      return res.status(401).json({ error: 'Binding mismatch' });
    }
    const access = signAccessToken({ sub: payload.sub, role: payload.role }, '10m');
    const refresh = signRefreshToken({ sub: payload.sub, role: payload.role, jti: generateJti(), ip: payload.ip, ua: payload.ua }, '7d');
    res.cookie('refresh_token', refresh, refreshCookieOptions());
    res.json({ accessToken: access });
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('refresh_token', { path: '/api/auth/refresh' });
  logger.info({ event: 'logout', ip: req.ip, ua: req.headers['user-agent'] }, 'user logout');
  res.status(204).send();
});

export default router;
