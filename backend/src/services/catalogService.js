import { GalleryItem } from '../models/GalleryItem.js';
import { Package } from '../models/Package.js';
import { Service } from '../models/Service.js';
import { Testimonial } from '../models/Testimonial.js';

/** Read-only queries for public website content. */
export const catalogService = {
  listServices: () => Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 }),
  listPackages: () => Package.find({ isActive: true }).sort({ order: 1, createdAt: 1 }),
  listGallery: (category) => {
    const filter = { isActive: true };
    if (category) filter.category = category;
    return GalleryItem.find(filter).sort({ order: 1, createdAt: 1 });
  },
  listTestimonials: () => Testimonial.find({ isPublished: true }).sort({ order: 1, createdAt: -1 }),
};
