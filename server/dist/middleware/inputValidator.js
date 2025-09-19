"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLogin = exports.validatePayment = void 0;
const validation_1 = require("../utils/validation");
const validatePayment = (req, res, next) => {
    if (!(0, validation_1.isValidPayment)(req.body))
        return res.status(400).json({ error: 'Invalid payment instruction' });
    next();
};
exports.validatePayment = validatePayment;
const validateLogin = (req, res, next) => {
    const { username, password } = req.body || {};
    if (!validation_1.patterns.username.test(username || '') || typeof password !== 'string' || !(0, validation_1.isStrongPassword)(password)) {
        return res.status(400).json({ error: 'Invalid credentials' });
    }
    next();
};
exports.validateLogin = validateLogin;
