/**
 * Mock persistence for form submissions while no backend is connected.
 * Submissions are kept in this browser's localStorage (for developer
 * inspection only) under `shubharambh-mock-<collection>`.
 */
const PREFIX = 'shubharambh-mock-';

export function generateReference(prefix) {
  const date = new Date();
  const ymd = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${random}`;
}

export function saveMockSubmission(collection, data, refPrefix) {
  const record = { ...data, referenceId: generateReference(refPrefix), createdAt: new Date().toISOString() };
  try {
    const key = `${PREFIX}${collection}`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([record, ...existing].slice(0, 50)));
  } catch {
    // Storage may be unavailable (private mode); the mock still succeeds.
  }
  return record;
}
