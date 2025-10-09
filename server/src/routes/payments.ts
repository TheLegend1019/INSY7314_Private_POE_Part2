import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { validatePayment } from '../middleware/inputValidator';
import { verifyToken } from '../utils/jwt';

const prisma = new PrismaClient();
const router = Router();

function requireAuth(req: any, res: any, next: any) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const payload = verifyToken<any>(token);
    req.user = { id: Number(payload.sub), role: payload.role };
    next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

router.post('/', requireAuth, validatePayment, async (req: any, res) => {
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
  res.status(201).json({ id: payment.id });
});

router.get('/my', requireAuth, async (req: any, res) => {
  const payments = await prisma.payment.findMany({ where: { customerId: req.user.id }, orderBy: { createdAt: 'desc' } });
  res.json(payments);
});

export default router;
