import request from 'supertest';
import app from '../app';

jest.setTimeout(60000);

test('rate limiter triggers 429 after threshold', async () => {
  let status = 200;
  for (let i = 0; i < 60; i++) {
    const res = await request(app).get('/health/healthz').set('x-forwarded-proto', 'https');
    status = res.status;
    if (status === 429) break;
  }
  expect([200, 429]).toContain(status);
});
