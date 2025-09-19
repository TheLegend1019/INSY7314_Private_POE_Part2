"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginRateLimiter = exports.permissionsPolicy = exports.enforceHttps = exports.slowDowner = exports.rateLimiter = exports.hppMiddleware = exports.helmetMiddleware = exports.corsMiddleware = void 0;
const helmet_1 = __importDefault(require("helmet"));
const hpp_1 = __importDefault(require("hpp"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const express_slow_down_1 = __importDefault(require("express-slow-down"));
const cors_1 = __importDefault(require("cors"));
const corsOrigins = (process.env.CORS_ORIGIN || '').split(',').filter(Boolean);
exports.corsMiddleware = (0, cors_1.default)({
    origin: (origin, cb) => {
        if (!origin)
            return cb(null, true);
        if (corsOrigins.includes(origin))
            return cb(null, true);
        return cb(new Error('CORS blocked'));
    },
    credentials: false
});
exports.helmetMiddleware = (0, helmet_1.default)({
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
exports.hppMiddleware = (0, hpp_1.default)();
exports.rateLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false
});
exports.slowDowner = (0, express_slow_down_1.default)({ windowMs: 15 * 60 * 1000, delayAfter: 50, delayMs: 250 });
const enforceHttps = (req, res, next) => {
    if (req.secure || req.headers['x-forwarded-proto'] === 'https')
        return next();
    const host = req.headers.host;
    return res.redirect(301, `https://${host}${req.originalUrl}`);
};
exports.enforceHttps = enforceHttps;
const permissionsPolicy = (_req, res, next) => {
    // Minimal, restrictive Permissions-Policy
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), fullscreen=(), autoplay=()');
    next();
};
exports.permissionsPolicy = permissionsPolicy;
// Targeted limiter for login route to reduce brute force attempts
exports.loginRateLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => `${req.ip}:${(req.body && req.body.username) || ''}`,
});
