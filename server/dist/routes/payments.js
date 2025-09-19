"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const inputValidator_1 = require("../middleware/inputValidator");
const auth_1 = require("../middleware/auth");
const logging_1 = require("../middleware/logging");
const prisma = new client_1.PrismaClient();
const router = (0, express_1.Router)();
router.post('/', auth_1.requireAuth, inputValidator_1.validatePayment, async (req, res) => {
    if (!req.user)
        return res.status(401).json({ error: 'Unauthorized' });
    const { beneficiaryName, accountNumber, swift, bankName, amount, currency, reference, customerId } = req.body;
    if (Number(customerId) !== req.user.id)
        return res.status(403).json({ error: 'Forbidden' });
    const payment = await prisma.payment.create({
        data: {
            beneficiaryName,
            accountNumber,
            swift,
            bankName,
            amount: String(amount),
            currency,
            reference,
            customerId: req.user.id,
            status: 'PENDING_REVIEW'
        }
    });
    logging_1.logger.info({ event: 'payment_create', userId: req.user.id, paymentId: payment.id, amount, currency }, 'payment created');
    res.status(201).json({ id: payment.id });
});
router.get('/my', auth_1.requireAuth, async (req, res) => {
    if (!req.user)
        return res.status(401).json({ error: 'Unauthorized' });
    const payments = await prisma.payment.findMany({ where: { customerId: req.user.id }, orderBy: { createdAt: 'desc' } });
    res.json(payments);
});
// Employee endpoints
router.get('/pending', auth_1.requireAuth, (0, auth_1.requireRole)('EMPLOYEE'), async (_req, res) => {
    const rows = await prisma.payment.findMany({ where: { status: 'PENDING_REVIEW' }, orderBy: { createdAt: 'asc' } });
    res.json(rows);
});
router.post('/:id/approve', auth_1.requireAuth, (0, auth_1.requireRole)('EMPLOYEE'), async (req, res) => {
    const id = Number(req.params.id);
    const updated = await prisma.payment.update({
        where: { id },
        data: {
            status: 'APPROVED',
            reviewedBy: req.user.id,
            reviewedAt: new Date()
        }
    });
    logging_1.logger.info({ event: 'payment_approve', paymentId: id, employeeId: req.user.id }, 'payment approved');
    res.json(updated);
});
router.post('/:id/reject', auth_1.requireAuth, (0, auth_1.requireRole)('EMPLOYEE'), async (req, res) => {
    const id = Number(req.params.id);
    const { reason } = (req.body || {});
    const updated = await prisma.payment.update({
        where: { id },
        data: {
            status: 'REJECTED',
            reviewedBy: req.user.id,
            reviewedAt: new Date(),
            decisionReason: reason || 'Not specified'
        }
    });
    logging_1.logger.info({ event: 'payment_reject', paymentId: id, employeeId: req.user.id, reason }, 'payment rejected');
    res.json(updated);
});
exports.default = router;
