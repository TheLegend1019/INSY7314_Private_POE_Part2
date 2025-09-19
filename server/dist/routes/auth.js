"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const bcrypt_1 = require("../utils/bcrypt");
const jwt_1 = require("../utils/jwt");
const inputValidator_1 = require("../middleware/inputValidator");
const security_1 = require("../middleware/security");
const logging_1 = require("../middleware/logging");
const prisma = new client_1.PrismaClient();
const router = (0, express_1.Router)();
function refreshCookieOptions() {
    return {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth/refresh',
        maxAge: 7 * 24 * 60 * 60 * 1000
    };
}
router.post('/login', security_1.loginRateLimiter, inputValidator_1.validateLogin, async (req, res) => {
    const { username, password } = req.body;
    const user = await prisma.user.findUnique({ where: { username } });
    if (!user)
        return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await (0, bcrypt_1.verifyPassword)(password, user.password);
    if (!ok)
        return res.status(401).json({ error: 'Invalid credentials' });
    const context = { ip: req.ip, ua: req.headers['user-agent'] || '' };
    const access = (0, jwt_1.signAccessToken)({ sub: String(user.id), role: user.role }, '10m');
    const jti = (0, jwt_1.generateJti)();
    const refresh = (0, jwt_1.signRefreshToken)({ sub: String(user.id), role: user.role, jti, ...context }, '7d');
    res.cookie('refresh_token', refresh, refreshCookieOptions());
    logging_1.logger.info({ event: 'login', userId: user.id, username: user.username, ip: req.ip }, 'user login');
    res.json({ accessToken: access });
});
router.post('/refresh', async (req, res) => {
    const token = req.cookies?.refresh_token;
    if (!token)
        return res.status(401).json({ error: 'No refresh token' });
    try {
        const payload = (0, jwt_1.verifyToken)(token);
        // Bind IP/UA
        if (payload.ip !== req.ip || payload.ua !== (req.headers['user-agent'] || '')) {
            return res.status(401).json({ error: 'Binding mismatch' });
        }
        const access = (0, jwt_1.signAccessToken)({ sub: payload.sub, role: payload.role }, '10m');
        const refresh = (0, jwt_1.signRefreshToken)({ sub: payload.sub, role: payload.role, jti: (0, jwt_1.generateJti)(), ip: payload.ip, ua: payload.ua }, '7d');
        res.cookie('refresh_token', refresh, refreshCookieOptions());
        res.json({ accessToken: access });
    }
    catch (e) {
        return res.status(401).json({ error: 'Invalid token' });
    }
});
router.post('/logout', (req, res) => {
    res.clearCookie('refresh_token', { path: '/api/auth/refresh' });
    logging_1.logger.info({ event: 'logout', ip: req.ip, ua: req.headers['user-agent'] }, 'user logout');
    res.status(204).send();
});
exports.default = router;
