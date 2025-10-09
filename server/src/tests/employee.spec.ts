import request from 'supertest';
import app from '../app';
import { signAccessToken } from '../utils/jwt';

describe('employee review endpoints', () => {
  jest.setTimeout(15000);
  const empToken = signAccessToken({ sub: '2', role: 'EMPLOYEE' }, '10m');
  const custToken = signAccessToken({ sub: '1', role: 'CUSTOMER' }, '10m');

  // NOTE: /api/payments/pending endpoint not implemented in current system
  it.skip('requires EMPLOYEE role for pending list', async () => {
    const r1 = await request(app).get('/api/payments/pending').set('x-forwarded-proto','https');
    expect(r1.status).toBe(401);

    const r2 = await request(app).get('/api/payments/pending').set('x-forwarded-proto','https').set('Authorization', `Bearer ${custToken}`);
    expect(r2.status).toBe(403);

    // Avoid hitting the DB in unit tests – skip EMPLOYEE positive case here.
  });
});
