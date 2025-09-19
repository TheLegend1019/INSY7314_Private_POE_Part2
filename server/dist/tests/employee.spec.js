"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const jwt_1 = require("../utils/jwt");
describe('employee review endpoints', () => {
    jest.setTimeout(15000);
    const empToken = (0, jwt_1.signAccessToken)({ sub: '2', role: 'EMPLOYEE' }, '10m');
    const custToken = (0, jwt_1.signAccessToken)({ sub: '1', role: 'CUSTOMER' }, '10m');
    it('requires EMPLOYEE role for pending list', async () => {
        const r1 = await (0, supertest_1.default)(app_1.default).get('/api/payments/pending').set('x-forwarded-proto', 'https');
        expect(r1.status).toBe(401);
        const r2 = await (0, supertest_1.default)(app_1.default).get('/api/payments/pending').set('x-forwarded-proto', 'https').set('Authorization', `Bearer ${custToken}`);
        expect(r2.status).toBe(403);
        // Avoid hitting the DB in unit tests – skip EMPLOYEE positive case here.
    });
});
