"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patterns = void 0;
exports.isValidPayment = isValidPayment;
exports.isStrongPassword = isStrongPassword;
exports.patterns = {
    name: /^[A-Za-z ,.'-]{2,60}$/,
    swift: /^[A-Z0-9]{8}([A-Z0-9]{3})?$/,
    iban: /^[A-Z0-9]{10,34}$/,
    currency: /^[A-Z]{3}$/,
    amount: /^(?:0|[1-9]\d{0,12})(?:\.\d{1,2})?$/,
    reference: /^[A-Za-z0-9 ,.'\-]{0,140}$/,
    username: /^[A-Za-z0-9_.-]{3,32}$/
};
function isValidPayment(input) {
    const { beneficiaryName, accountNumber, swift, bankName, amount, currency, reference, customerId } = input || {};
    return (exports.patterns.name.test(beneficiaryName) &&
        exports.patterns.iban.test(accountNumber) &&
        exports.patterns.swift.test(swift) &&
        exports.patterns.name.test(bankName) &&
        exports.patterns.amount.test(String(amount)) &&
        exports.patterns.currency.test(currency) &&
        exports.patterns.reference.test(reference || '') &&
        Number.isInteger(customerId) && customerId > 0);
}
function isStrongPassword(pw) {
    // min 12, upper, lower, digit, special
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[~!@#$%^&*()_+\-={}\[\]:;"'<>?,./]).{12,}$/.test(pw);
}
