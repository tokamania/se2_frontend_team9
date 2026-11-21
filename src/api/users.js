/**
 * User API (backend: /users).
 * CONTRACT for F3 – see src/api/README.md. Bodies below are TEMPORARY mocks.
 */
import { ApiError } from './apiError.js';
import { users, CURRENT_USER_ID } from './mock/mockData.js';
import { clone, delay } from './mock/mockUtils.js';

/**
 * Profile of the logged-in user. GET /users/me
 * Used to tell whether a ride belongs to "me" (driver view vs passenger view).
 *
 * @returns {Promise<Object>} Swagger: User (only userId is required by the pages)
 */
export async function getCurrentUser() {
  await delay();
  return clone(users.find((u) => u.userId === CURRENT_USER_ID));
}

/**
 * Public (GDPR-filtered) profile of a user, e.g. a ride's driver. GET /users/{userId}
 *
 * @param {number|string} userId
 * @returns {Promise<Object>} Swagger: PublicUser { userId, fullName, averageRating, isVerified, ... }
 * @throws {ApiError} 404 when the user does not exist
 */
export async function getUserById(userId) {
  await delay();
  const user = users.find((u) => u.userId === Number(userId));
  if (!user) throw new ApiError(`User ${userId} was not found`, 404, 'NOT_FOUND');
  return clone(user);
}
