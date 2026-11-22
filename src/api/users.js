/**
 * User API adapter connecting components to userApi service.
 * @module api/users
 */

import * as userApi from './userApi.js';
import { ApiError } from './apiError.js';

/**
 * Retrieves the profile of the current authenticated user.
 * GET /users/me
 * @returns {Promise<Object>}
 */
export async function getCurrentUser() {
  const res = await userApi.getMyProfile();
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}

/**
 * Retrieves a user's public profile by ID.
 * GET /users/{userId}
 * @param {number|string} userId
 * @returns {Promise<Object>}
 */
export async function getUserById(userId) {
  const res = await userApi.getUserById(userId);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}
