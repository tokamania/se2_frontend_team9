/**
 * Rating API adapter connecting components to bookingApi service.
 * @module api/ratings
 */

import * as bookingApi from './bookingApi.js';
import { ApiError } from './apiError.js';

/**
 * Rates another user after a completed ride.
 * POST /ratings
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export async function createRating(data) {
  const res = await bookingApi.createRating(data);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}
