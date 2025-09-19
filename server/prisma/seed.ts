import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/bcrypt';

const prisma = new PrismaClient();

async function main() {
  const customerPw = await hashPassword('StrongP@ssw0rd!');
  const employeePw = await hashPassword('StrongerP@ssw0rd!');

  const customer = await prisma.user.upsert({
    where: { username: 'customer1' },
    update: {},
    create: { username: 'customer1', password: customerPw, role: 'CUSTOMER' }
  });

  await prisma.user.upsert({
    where: { username: 'employee1' },
    update: {},
    create: { username: 'employee1', password: employeePw, role: 'EMPLOYEE' }
  });

  await prisma.payment.createMany({
    data: []
  });

  // Seed initial payments only if none exist
  const existing = await prisma.payment.count();
  if (existing === 0) {
    await prisma.payment.createMany({
      data: [
        {
          beneficiaryName: 'John Doe',
          accountNumber: 'GB29NWBK60161331926819',
          swift: 'NWBKGB2L',
          bankName: 'NatWest',
          amount: '1000.00',
          currency: 'GBP',
          reference: 'Invoice 123',
          customerId: customer.id,
          status: 'PENDING_REVIEW'
        },
        {
          beneficiaryName: 'Jane Smith',
          accountNumber: 'DE89370400440532013000',
          swift: 'DEUTDEFF',
          bankName: 'Deutsche Bank',
          amount: '250.50',
          currency: 'EUR',
          reference: 'Order 456',
          customerId: customer.id,
          status: 'PENDING_REVIEW'
        }
      ]
    });
  }
}

main().finally(async () => { await prisma.$disconnect(); });
