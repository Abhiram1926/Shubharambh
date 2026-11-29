/**
 * Creates the first admin account from ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD
 * in backend/.env. Run once: npm run create-admin
 * Afterwards, remove ADMIN_PASSWORD from .env.
 */
import { assertRequiredEnv } from '../src/config/env.js';
import { connectDatabase, disconnectDatabase } from '../src/config/db.js';
import { User } from '../src/models/User.js';
import { logger } from '../src/utils/logger.js';

async function run() {
  assertRequiredEnv();
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env first.');
  }
  if (ADMIN_PASSWORD.length < 10) {
    throw new Error('ADMIN_PASSWORD must be at least 10 characters.');
  }

  await connectDatabase();
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    logger.warn(`A user with email ${ADMIN_EMAIL} already exists — nothing changed.`);
  } else {
    await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' });
    logger.info(`Admin account created for ${ADMIN_EMAIL}. Remove ADMIN_PASSWORD from .env now.`);
  }
  await disconnectDatabase();
}

run().catch(async (error) => {
  logger.error(error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});
