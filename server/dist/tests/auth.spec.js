"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt_1 = require("../utils/bcrypt");
test('bcrypt hashes with salt and verifies', async () => {
    const pw = 'StrongP@ssw0rd!';
    const hash1 = await (0, bcrypt_1.hashPassword)(pw);
    const hash2 = await (0, bcrypt_1.hashPassword)(pw);
    expect(hash1).not.toEqual(hash2);
    expect(await (0, bcrypt_1.verifyPassword)(pw, hash1)).toBe(true);
});
test('bcrypt cost is >= 12', () => {
    expect(bcrypt_1.BCRYPT_COST).toBeGreaterThanOrEqual(12);
});
