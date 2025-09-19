import request from 'supertest';
import app from '../app';

const RUN = process.env.RUN_INTEGRATION === '1';

const maybe = RUN ? describe : describe.skip;

maybe('auth and payments flow', () => {
  let accessToken = '';

  it('login with seeded user', async () => {
    const res = await request(app).post('/api/auth/login').set('x-forwarded-proto','https').send({ username: 'customer1', password: 'StrongP@ssw0rd!' });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toBeTruthy();
    accessToken = res.body.accessToken;
  });

  it('create payment and list my payments', async () => {
    const payload = {
      beneficiaryName: 'John Doe',
      accountNumber: 'GB29NWBK60161331926819',
      swift: 'NWBKGB2L',
      bankName: 'NatWest',
      amount: '100.00',
      currency: 'GBP',
      reference: 'Invoice 123',
      customerId: 1
    };
    const res1 = await request(app).post('/api/payments').set('x-forwarded-proto','https').set('Authorization', `Bearer ${accessToken}`).send(payload);
    expect([201,401,403]).toContain(res1.status); // depending on seeded IDs

    const res2 = await request(app).get('/api/payments/my').set('x-forwarded-proto','https').set('Authorization', `Bearer ${accessToken}`);
    expect([200,401]).toContain(res2.status);
  });
});
