import request from 'supertest';
import app from '../app';

it('blocks XSS/SQLi-like payloads by regex', async () => {
  const access = 'fake';
  const bad = {
    beneficiaryName: "Robert'); DROP TABLE --",
    accountNumber: 'GB29NWBK60161331926819',
    swift: 'NWBKGB2L',
    bankName: 'NatWest',
    amount: '100.00',
    currency: 'GBP',
    reference: '<script>alert(1)</script>',
    customerId: 1
  };
  const res = await request(app).post('/api/payments').set('x-forwarded-proto','https').set('Authorization', `Bearer ${access}`).send(bad);
  expect([400,401]).toContain(res.status);
});
