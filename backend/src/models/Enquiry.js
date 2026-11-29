import mongoose from 'mongoose';
import { BUDGET_RANGES, ENQUIRY_STATUSES, EVENT_CATEGORIES, REQUIRED_SERVICES } from './constants.js';

/**
 * An event enquiry / booking REQUEST submitted from the website.
 * It is not a confirmed booking; `status` tracks follow-up by the team.
 */
const enquirySchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, trim: true, maxlength: 80 },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    eventCategory: { type: String, enum: EVENT_CATEGORIES, required: true },
    eventDate: { type: Date, required: true },
    venue: { type: String, required: true, trim: true, maxlength: 150 },
    guestCount: { type: Number, required: true, min: 1, max: 100000 },
    services: { type: [{ type: String, enum: REQUIRED_SERVICES }], default: [] },
    budgetRange: { type: String, enum: BUDGET_RANGES },
    packageId: { type: String, trim: true, maxlength: 50 },
    notes: { type: String, trim: true, maxlength: 1500 },

    status: { type: String, enum: ENQUIRY_STATUSES, default: 'new', index: true },
    internalNotes: { type: String, trim: true, maxlength: 3000 },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    source: { type: String, default: 'website' },
  },
  { timestamps: true },
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ eventDate: 1 });

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
