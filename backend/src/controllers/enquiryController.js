import { enquiryService } from '../services/enquiryService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

/** POST /api/enquiries — public */
export const createEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.create(req.validated.body);
  sendSuccess(res, {
    statusCode: 201,
    message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
    data: { referenceId: enquiry.referenceId, status: enquiry.status, createdAt: enquiry.createdAt },
  });
});

/** GET /api/enquiries — admin/staff */
export const listEnquiries = asyncHandler(async (req, res) => {
  const { items, meta } = await enquiryService.list(req.validated.query);
  sendSuccess(res, { data: items, meta });
});

/** GET /api/enquiries/:id — admin/staff */
export const getEnquiry = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: await enquiryService.getById(req.params.id) });
});

/** PUT /api/enquiries/:id — admin/staff (status & internal notes only) */
export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await enquiryService.update(req.params.id, req.validated.body);
  sendSuccess(res, { message: 'Enquiry updated.', data: enquiry });
});

/** DELETE /api/enquiries/:id — admin only */
export const deleteEnquiry = asyncHandler(async (req, res) => {
  await enquiryService.remove(req.params.id);
  sendSuccess(res, { message: 'Enquiry deleted.' });
});
