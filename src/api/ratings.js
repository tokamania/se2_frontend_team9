/**
 * Rating API (backend: /ratings).
 * CONTRACT for F3 – see src/api/README.md. Body below is a TEMPORARY mock.
 */
import { ApiError } from './apiError.js';
import { BANNED_WORDS, CURRENT_USER_ID } from './mock/mockData.js';
import { delay } from './mock/mockUtils.js';

let mockRatingId = 400;

/**
 * Rates another user after a completed ride. POST /ratings
 *
 * @param {Object} data - Swagger: RatingCreate { reviewedId, rideId, stars (1-5), comment? }
 * @returns {Promise<Object>} Swagger: Rating
 * @throws {ApiError} 400 invalid stars or comment against community guidelines (S-3)
 */
export async function createRating(data) {
  await delay();
  if (!Number.isInteger(data.stars) || data.stars < 1 || data.stars > 5) {
    throw new ApiError('Stars must be between 1 and 5', 400, 'VALIDATION_ERROR');
  }
  const comment = (data.comment ?? '').toLowerCase();
  if (BANNED_WORDS.some((word) => comment.includes(word))) {
    throw new ApiError(
      'Your comment violates our community guidelines. Please review and rewrite your feedback to submit.',
      400,
      'COMMUNITY_GUIDELINES',
    );
  }
  mockRatingId += 1;
  return {
    ratingId: mockRatingId,
    reviewerId: CURRENT_USER_ID,
    ...data,
    createdAt: new Date().toISOString(),
  };
}
