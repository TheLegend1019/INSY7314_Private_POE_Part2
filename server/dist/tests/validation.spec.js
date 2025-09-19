"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const validation_1 = require("../utils/validation");
test('name regex allows valid names and rejects invalid', () => {
    expect(validation_1.patterns.name.test('John Doe')).toBe(true);
    expect(validation_1.patterns.name.test('J')).toBe(false);
});
test('payment validation rejects SQLi looking inputs', () => {
    const bad = {
        beneficiaryName: "Robert'); DROP TABLE --",
        accountNumber: 'GB29NWBK60161331926819',
        swift: 'NWBKGB2L',
        bankName: 'NatWest',
        amount: '100.00',
        currency: 'GBP',
        reference: 'ok',
        customerId: 1
    };
    expect((0, validation_1.isValidPayment)(bad)).toBe(false);
});
