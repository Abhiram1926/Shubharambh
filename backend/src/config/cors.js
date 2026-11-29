import { env } from './env.js';

/** Only the configured frontend origins may call the API from a browser. */
export const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser clients (curl, server-to-server) which send no Origin.
    if (!origin || env.corsOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,
};
