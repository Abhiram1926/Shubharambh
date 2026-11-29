import { authService } from '../services/authService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

/**
 * POST /api/auth/login
 * Public self-registration is intentionally not offered yet — admin and staff
 * accounts are created with `npm run create-admin` (see docs/SETUP_GUIDE.md).
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;
  const { token, user } = await authService.login(email, password);
  sendSuccess(res, { message: 'Signed in.', data: { token, user } });
});

/** GET /api/auth/me */
export const me = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: req.user });
});
