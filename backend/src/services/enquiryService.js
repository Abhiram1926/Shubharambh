import { Enquiry } from '../models/Enquiry.js';
import { ApiError } from '../utils/ApiError.js';
import { generateReferenceId } from '../utils/referenceId.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const enquiryService = {
  async create(data) {
    return Enquiry.create({ ...data, referenceId: generateReferenceId('SBE') });
  },

  async list({ status, page = 1, limit = 20, search } = {}) {
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      const re = new RegExp(escapeRegex(search), 'i');
      filter.$or = [{ customerName: re }, { email: re }, { mobile: re }, { referenceId: re }, { venue: re }];
    }
    const [items, total] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Enquiry.countDocuments(filter),
    ]);
    return { items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
  },

  async getById(id) {
    const enquiry = await Enquiry.findById(id).populate('assignedTo', 'name email');
    if (!enquiry) throw ApiError.notFound('Enquiry not found.');
    return enquiry;
  },

  async update(id, changes) {
    const enquiry = await Enquiry.findByIdAndUpdate(id, changes, { new: true, runValidators: true });
    if (!enquiry) throw ApiError.notFound('Enquiry not found.');
    return enquiry;
  },

  async remove(id) {
    const enquiry = await Enquiry.findByIdAndDelete(id);
    if (!enquiry) throw ApiError.notFound('Enquiry not found.');
    return enquiry;
  },
};
