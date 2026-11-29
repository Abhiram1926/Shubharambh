import { contactService } from '../services/contactService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

/** POST /api/contact — public */
export const createContactMessage = asyncHandler(async (req, res) => {
  const message = await contactService.create(req.validated.body);
  sendSuccess(res, {
    statusCode: 201,
    message: 'Thank you for reaching out. We will get back to you shortly.',
    data: { referenceId: message.referenceId },
  });
});

/** GET /api/contact — admin/staff */
export const listContactMessages = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const { items, meta } = await contactService.list({ page, limit });
  sendSuccess(res, { data: items, meta });
});
