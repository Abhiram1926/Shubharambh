import mongoose from 'mongoose';

/**
 * Customer testimonial. Only publish genuine, consented feedback.
 * `isDemo: true` entries are placeholders and are labelled as such in the UI.
 */
const testimonialSchema = new mongoose.Schema(
  {
    quote: { type: String, required: true, trim: true, maxlength: 600 },
    author: { type: String, required: true, trim: true, maxlength: 80 },
    event: { type: String, trim: true, maxlength: 80 },
    isDemo: { type: Boolean, default: false },
    consentReceived: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

testimonialSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    delete ret.__v;
    return ret;
  },
});

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
