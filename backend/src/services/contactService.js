import { ContactMessage } from '../models/ContactMessage.js';
import { generateReferenceId } from '../utils/referenceId.js';

export const contactService = {
  async create(data) {
    return ContactMessage.create({ ...data, referenceId: generateReferenceId('SBC') });
  },

  async list({ page = 1, limit = 20 } = {}) {
    const [items, total] = await Promise.all([
      ContactMessage.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      ContactMessage.countDocuments(),
    ]);
    return { items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
  },
};
