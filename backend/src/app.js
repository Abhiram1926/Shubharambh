import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { corsOptions } from './config/cors.js';
import { apiLimiter, sanitizeInput } from './middleware/security.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import apiRoutes from './routes/index.js';

/** Builds the Express app (no network listening here — see server.js). */
export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1); // correct client IPs behind a proxy / load balancer

  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(express.json({ limit: '20kb' }));
  app.use(sanitizeInput);
  if (!env.isProduction) app.use(morgan('dev'));

  app.use('/api', apiLimiter, apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
