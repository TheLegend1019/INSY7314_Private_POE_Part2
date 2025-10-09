"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const inputValidator_1 = require("../middleware/inputValidator");
const jwt_1 = require("../utils/jwt");
const prisma = new client_1.PrismaClient();
const router = (0, express_1.Router)();
function requireAuth(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const payload = (0, jwt_1.verifyToken)(token);
        req.user = { id: Number(payload.sub), role: payload.role };
        next();
    }
    catch {
        return res.status(401).json({ error: 'Unauthorized' });
    }
}
router.post('/', requireAuth, inputValidator_1.validatePayment, async (req, res) => {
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
    res.status(201).json({ id: payment.id });
});
router.get('/my', requireAuth, async (req, res) => {
    const payments = await prisma.payment.findMany({ where: { customerId: req.user.id }, orderBy: { createdAt: 'desc' } });
    res.json(payments);
});
exports.default = router;
