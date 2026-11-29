import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

export function signToken(user) {
  return jwt.sign({ sub: String(user._id), role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export const authService = {
  async login(email, password) {
    const user = await User.findOne({ email }).select('+password');
    // Same message for unknown email and wrong password, to avoid account enumeration.
    if (!user || !user.isActive || !(await user.comparePassword(password))) {
      throw ApiError.unauthorized('Invalid email or password.');
    }
    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });
    return { token: signToken(user), user };
  },
};
