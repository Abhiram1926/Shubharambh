import mongoose from 'mongoose';

/** Service category shown on the website (same shape as frontend/src/data/services.js). */
const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    overviewTitle: { type: String, required: true, trim: true },
    icon: { type: String, default: 'Sparkles' },
    image: { type: String, required: true },
    summary: { type: String, required: true, maxlength: 200 },
    description: { type: String, required: true, maxlength: 1000 },
    offerings: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

serviceSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret.slug;
    delete ret.__v;
    return ret;
  },
});

export const Service = mongoose.model('Service', serviceSchema);
