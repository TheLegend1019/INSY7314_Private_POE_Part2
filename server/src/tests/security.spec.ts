import request from 'supertest';
import app from '../app';

test('HTTP redirects to HTTPS via middleware when not secure', async () => {
  const res = await request(app).get('/health/healthz');
  expect(res.status).toBe(301);
});

test('security headers present', async () => {
  const res = await request(app).get('/health/healthz').set('x-forwarded-proto', 'https');
  expect(res.headers['strict-transport-security']).toBeDefined();
  expect(res.headers['x-frame-options']).toBeDefined();
  expect(res.headers['x-content-type-options']).toBeDefined();
  expect(res.headers['referrer-policy']).toBeDefined();
});
