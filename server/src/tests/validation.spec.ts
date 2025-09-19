import { patterns, isValidPayment } from '../utils/validation';

test('name regex allows valid names and rejects invalid', () => {
  expect(patterns.name.test('John Doe')).toBe(true);
  expect(patterns.name.test('J')).toBe(false);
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
  expect(isValidPayment(bad)).toBe(false);
});
