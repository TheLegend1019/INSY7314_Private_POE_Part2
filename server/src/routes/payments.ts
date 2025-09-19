import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validatePayment } from '../middleware/inputValidator';
import { requireAuth, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { logger } from '../middleware/logging';

const prisma = new PrismaClient();
const router = Router();

router.post('/', requireAuth, validatePayment, async (req: AuthenticatedRequest, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const {
    beneficiaryName, accountNumber, swift, bankName, amount, currency, reference, customerId
  } = req.body;

  if (Number(customerId) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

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
  logger.info({ event: 'payment_create', userId: req.user.id, paymentId: payment.id, amount, currency }, 'payment created');
  res.status(201).json({ id: payment.id });
});

router.get('/my', requireAuth, async (req: AuthenticatedRequest, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const payments = await prisma.payment.findMany({ where: { customerId: req.user.id }, orderBy: { createdAt: 'desc' } });
  res.json(payments);
});

// Employee endpoints
router.get('/pending', requireAuth, requireRole('EMPLOYEE'), async (_req, res) => {
  const rows = await prisma.payment.findMany({ where: { status: 'PENDING_REVIEW' }, orderBy: { createdAt: 'asc' } });
  res.json(rows);
});

router.post('/:id/approve', requireAuth, requireRole('EMPLOYEE'), async (req: AuthenticatedRequest, res) => {
  const id = Number(req.params.id);
  const updated = await prisma.payment.update({
    where: { id },
    data: {
      status: 'APPROVED',
      reviewedBy: req.user!.id,
      reviewedAt: new Date()
    }
  });
  logger.info({ event: 'payment_approve', paymentId: id, employeeId: req.user!.id }, 'payment approved');
  res.json(updated);
});

router.post('/:id/reject', requireAuth, requireRole('EMPLOYEE'), async (req: AuthenticatedRequest, res) => {
  const id = Number(req.params.id);
  const { reason } = (req.body || {}) as { reason?: string };
  const updated = await prisma.payment.update({
    where: { id },
    data: {
      status: 'REJECTED',
      reviewedBy: req.user!.id,
      reviewedAt: new Date(),
      decisionReason: reason || 'Not specified'
    }
  });
  logger.info({ event: 'payment_reject', paymentId: id, employeeId: req.user!.id, reason }, 'payment rejected');
  res.json(updated);
});

export default router;
