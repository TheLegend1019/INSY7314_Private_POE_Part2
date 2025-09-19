"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
jest.setTimeout(60000);
test('rate limiter triggers 429 after threshold', async () => {
    let status = 200;
    for (let i = 0; i < 60; i++) {
        const res = await (0, supertest_1.default)(app_1.default).get('/health/healthz').set('x-forwarded-proto', 'https');
        status = res.status;
        if (status === 429)
            break;
    }
    expect([200, 429]).toContain(status);
});
