"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get('/healthz', (_req, res) => res.status(200).json({ ok: true }));
router.get('/readyz', (_req, res) => res.status(200).json({ ready: true }));
// Also mount under /health for reverse proxy path
router.get('/health/healthz', (_req, res) => res.status(200).json({ ok: true }));
router.get('/health/readyz', (_req, res) => res.status(200).json({ ready: true }));
exports.default = router;
