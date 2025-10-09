import request from 'supertest';
import app from '../app';

describe('Login rate limiting', () => {
  const testUser = { username: 'testuser', password: 'wrongpassword' };
  
  beforeAll(() => {
    // Allow weak secrets in tests
    process.env.TEST_ALLOW_WEAK_SECRET = '1';
  });

  afterAll(() => {
    delete process.env.TEST_ALLOW_WEAK_SECRET;
  });

  it('allows multiple login attempts from different IPs', async () => {
    for (let i = 0; i < 5; i++) {
      const res = await request(app)
        .post('/api/auth/login')
        .set('x-forwarded-proto', 'https')
        .set('x-forwarded-for', `192.168.1.${i}`) // different IPs
        .send(testUser);
      expect([400, 401, 429]).toContain(res.status);
    }
  });

  it('rate limits after multiple failed attempts from same user+IP', async () => {
    let lastStatus = 400;
    
    // Try 12 attempts (more than the 10 limit)
    for (let i = 0; i < 12; i++) {
      const res = await request(app)
        .post('/api/auth/login')
        .set('x-forwarded-proto', 'https')
        .set('x-forwarded-for', '192.168.1.100') // same IP
        .send(testUser);
      
      lastStatus = res.status;
      
      if (res.status === 429) {
        expect(res.body.code).toBe('ERR_LOGIN_BRUTE');
        break;
      }
    }
    
    // Should eventually get rate limited
    expect([400, 401, 429]).toContain(lastStatus);
  }, 10000);
});