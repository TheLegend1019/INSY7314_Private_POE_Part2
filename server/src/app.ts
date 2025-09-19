import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import { helmetMiddleware, corsMiddleware, hppMiddleware, rateLimiter, slowDowner, enforceHttps, permissionsPolicy } from './middleware/security';
import { requestId, logRequests } from './middleware/logging';
import health from './routes/health';
import auth from './routes/auth';
import payments from './routes/payments';
import { errorHandler } from './middleware/errors';

const app = express();
app.set('trust proxy', 1);

app.use(requestId);
app.use(logRequests);
app.use(helmetMiddleware);
app.use(permissionsPolicy);
app.use(corsMiddleware);
app.use(hppMiddleware);
app.use(rateLimiter);
app.use(slowDowner);
app.use(enforceHttps);
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.use('/', health);
app.use('/api/auth', auth);
app.use('/api/payments', payments);

// Final error handler
app.use(errorHandler);

export default app;
