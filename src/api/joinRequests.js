/**
 * Join request API adapter connecting components to bookingApi service.
 * @module api/joinRequests
 */

import * as bookingApi from './bookingApi.js';
import { ApiError } from './apiError.js';

/**
 * Sends a join request for a ride.
 * POST /rides/{rideId}/join-requests
 * @param {number|string} rideId
 * @param {Object} [data={}]
 * @returns {Promise<Object>}
 */
export async function createJoinRequest(rideId, data = {}) {
  const res = await bookingApi.createJoinRequest(rideId, data);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}
