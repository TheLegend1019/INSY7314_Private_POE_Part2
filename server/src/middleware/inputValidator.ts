import type { RequestHandler } from 'express';
import { isValidPayment, patterns, isStrongPassword } from '../utils/validation';

export const validatePayment: RequestHandler = (req, res, next) => {
  if (!isValidPayment(req.body)) return res.status(400).json({ error: 'Invalid payment instruction' });
  next();
};

export const validateLogin: RequestHandler = (req, res, next) => {
  const { username, password } = req.body || {};
  if (!patterns.username.test(username || '') || typeof password !== 'string' || !isStrongPassword(password)) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }
  next();
};
