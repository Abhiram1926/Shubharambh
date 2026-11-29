import dotenv from 'dotenv';

dotenv.config();

const list = (value, fallback = []) =>
  value
    ? value
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
    : fallback;

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1d',
  corsOrigins: list(process.env.CORS_ORIGINS, ['http://localhost:5173']),
  formRateLimit: {
    windowMs: (Number(process.env.FORM_RATE_LIMIT_WINDOW_MINUTES) || 15) * 60 * 1000,
    max: Number(process.env.FORM_RATE_LIMIT_MAX) || 20,
  },
};

/** Fails fast at startup when required configuration is missing or unsafe. */
export function assertRequiredEnv() {
  const problems = [];
  if (!env.mongoUri) problems.push('MONGODB_URI is not set.');
  if (!env.jwtSecret) problems.push('JWT_SECRET is not set.');
  if (env.isProduction && env.jwtSecret.length < 32) problems.push('JWT_SECRET must be at least 32 characters in production.');
  if (env.jwtSecret === 'replace-with-a-long-random-secret' && env.isProduction) problems.push('JWT_SECRET still has the example value.');
  if (problems.length) {
    throw new Error(`Invalid environment configuration:\n  - ${problems.join('\n  - ')}\nSee backend/.env.example.`);
  }
}
