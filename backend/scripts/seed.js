/**
 * Seeds website content (services, packages, gallery, testimonials).
 * Usage: npm run seed            -> insert/update by key (safe to re-run)
 *        npm run seed -- --reset -> delete existing content first
 * Never touches users, enquiries or contact messages.
 */
import { assertRequiredEnv } from '../src/config/env.js';
import { connectDatabase, disconnectDatabase } from '../src/config/db.js';
import { GalleryItem, Package, Service, Testimonial } from '../src/models/index.js';
import { galleryItems, packages, services, testimonials } from '../src/data/seedData.js';
import { logger } from '../src/utils/logger.js';

const reset = process.argv.includes('--reset');

async function upsertMany(Model, items, keyField) {
  const ops = items.map((doc) => ({ updateOne: { filter: { [keyField]: doc[keyField] }, update: { $set: doc }, upsert: true } }));
  const result = await Model.bulkWrite(ops);
  logger.info(`${Model.modelName}: ${result.upsertedCount} inserted, ${result.modifiedCount} updated`);
}

async function run() {
  assertRequiredEnv();
  await connectDatabase();

  if (reset) {
    await Promise.all([Service.deleteMany({}), Package.deleteMany({}), GalleryItem.deleteMany({}), Testimonial.deleteMany({})]);
    logger.warn('Existing website content removed (--reset).');
  }

  await upsertMany(Service, services, 'slug');
  await upsertMany(Package, packages, 'key');
  await upsertMany(GalleryItem, galleryItems, 'title');
  await upsertMany(Testimonial, testimonials, 'quote');

  await disconnectDatabase();
  logger.info('Seeding complete.');
}

run().catch(async (error) => {
  logger.error(error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});
