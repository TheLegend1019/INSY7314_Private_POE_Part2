import pino from 'pino';
import type { RequestHandler } from 'express';
import { v4 as uuidv4 } from 'uuid';

export const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

export const requestId: RequestHandler = (req, res, next) => {
  const id = (req.headers['x-request-id'] as string) || uuidv4();
  res.setHeader('X-Request-ID', id);
  (req as any).id = id;
  next();
};

export const logRequests: RequestHandler = (req, _res, next) => {
  logger.info({ id: (req as any).id, method: req.method, url: req.url, ip: req.ip, ua: req.headers['user-agent'] }, 'request');
  next();
};
