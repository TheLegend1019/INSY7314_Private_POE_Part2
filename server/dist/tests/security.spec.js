"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
test('HTTP redirects to HTTPS via middleware when not secure', async () => {
    const res = await (0, supertest_1.default)(app_1.default).get('/health/healthz');
    expect(res.status).toBe(301);
});
test('security headers present', async () => {
    const res = await (0, supertest_1.default)(app_1.default).get('/health/healthz').set('x-forwarded-proto', 'https');
    expect(res.headers['strict-transport-security']).toBeDefined();
    expect(res.headers['x-frame-options']).toBeDefined();
    expect(res.headers['x-content-type-options']).toBeDefined();
    expect(res.headers['referrer-policy']).toBeDefined();
});
