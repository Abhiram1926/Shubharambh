import mongoose from 'mongoose';
import { MESSAGE_STATUSES } from './constants.js';

const contactMessageSchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    eventType: { type: String, required: true, trim: true, maxlength: 60 },
    eventDate: Date,
    guestCount: { type: Number, min: 1, max: 100000 },
    eventLocation: { type: String, trim: true, maxlength: 120 },
    budget: { type: String, trim: true, maxlength: 60 },
    message: { type: String, trim: true, maxlength: 1500 },
    status: { type: String, enum: MESSAGE_STATUSES, default: 'new', index: true },
  },
  { timestamps: true },
);

export const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);
