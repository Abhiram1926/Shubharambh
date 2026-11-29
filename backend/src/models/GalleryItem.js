import mongoose from 'mongoose';
import { GALLERY_CATEGORIES } from './constants.js';

/**
 * Gallery image. `isSample: true` marks stock inspiration that is NOT a
 * SHUBHARAMBH project; the frontend labels these clearly.
 */
const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, enum: GALLERY_CATEGORIES, required: true, index: true },
    image: { type: String, required: true },
    aspect: { type: String, enum: ['portrait', 'landscape', 'square'], default: 'landscape' },
    isSample: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

galleryItemSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret.__v;
    return ret;
  },
});

export const GalleryItem = mongoose.model('GalleryItem', galleryItemSchema);
