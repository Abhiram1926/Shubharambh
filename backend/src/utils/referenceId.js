import crypto from 'node:crypto';

/** Human-friendly reference, e.g. SBE-20270214-7F3K9Q */
export function generateReferenceId(prefix) {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const random = crypto.randomBytes(4).toString('hex').slice(0, 6).toUpperCase();
  return `${prefix}-${ymd}-${random}`;
}
