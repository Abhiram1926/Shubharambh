import mongoose from 'mongoose';

/**
 * Event package. Prices are optional — `pricing.label` defaults to
 * "Request a Custom Quote" until real pricing is decided.
 */
const packageSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true },
    description: { type: String, required: true, maxlength: 600 },
    idealFor: [{ type: String, trim: true }],
    included: [{ type: String, trim: true }],
    pricing: {
      amount: { type: Number, min: 0, default: null },
      currency: { type: String, default: 'INR' },
      label: { type: String, default: 'Request a Custom Quote' },
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

packageSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret.key;
    delete ret.__v;
    return ret;
  },
});

export const Package = mongoose.model('Package', packageSchema);
