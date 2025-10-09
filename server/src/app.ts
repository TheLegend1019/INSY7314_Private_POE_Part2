import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { helmetMiddleware, corsMiddleware, hppMiddleware, rateLimiter, slowDowner, enforceHttps, permissionsPolicy } from './middleware/security';
import { requestId, logRequests } from './middleware/logging';
import health from './routes/health';
import auth from './routes/auth';
import payments from './routes/payments';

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

// Serve static files for Railway deployment
if (process.env.NODE_ENV === 'production') {
  const publicPath = path.join(__dirname, '../public');
  app.use(express.static(publicPath));
  
  // Handle client-side routing - serve index.html for all non-API routes
  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api/')) {
      res.sendFile(path.join(publicPath, 'index.html'));
    } else {
      res.status(404).json({ error: 'API endpoint not found' });
    }
  });
}

export default app;
