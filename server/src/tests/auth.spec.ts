import { hashPassword, verifyPassword, BCRYPT_COST } from '../utils/bcrypt';

test('bcrypt hashes with salt and verifies', async () => {
  const pw = 'StrongP@ssw0rd!';
  const hash1 = await hashPassword(pw);
  const hash2 = await hashPassword(pw);
  expect(hash1).not.toEqual(hash2);
  expect(await verifyPassword(pw, hash1)).toBe(true);
});

test('bcrypt cost is >= 12', () => {
  expect(BCRYPT_COST).toBeGreaterThanOrEqual(12);
});
