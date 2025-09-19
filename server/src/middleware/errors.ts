import type { ErrorRequestHandler } from 'express';
import { logger } from './logging';

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  logger.error({ err: err?.message, stack: err?.stack, path: req.path }, 'unhandled error');
  res.status(500).json({ error: 'Internal Server Error' });
};
