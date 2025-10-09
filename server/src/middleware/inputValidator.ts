import type { RequestHandler } from 'express';
import { isValidPayment, patterns, isStrongPassword, isValidIBAN } from '../utils/validation';

export const validatePayment: RequestHandler = (req, res, next) => {
  if (!isValidPayment(req.body)) return res.status(400).json({ error: 'Invalid payment instruction' });
  
  // Additional IBAN checksum validation
  const { accountNumber } = req.body;
  if (accountNumber && !isValidIBAN(accountNumber)) {
    return res.status(422).json({ error: 'Invalid IBAN checksum', code: 'ERR_IBAN_CHECKSUM' });
  }
  
  next();
};

export const validateLogin: RequestHandler = (req, res, next) => {
  const { username, password } = req.body || {};
  if (!patterns.username.test(username || '') || typeof password !== 'string' || !isStrongPassword(password)) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }
  next();
};
