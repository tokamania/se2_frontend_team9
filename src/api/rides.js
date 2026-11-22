/**
 * Ride API adapter connecting components to rideApi service.
 * @module api/rides
 */

import * as rideApi from './rideApi.js';
import { ApiError } from './apiError.js';

/**
 * Searches for rides matching filters.
 * GET /rides/search
 * @param {Object} filters
 * @returns {Promise<{ count: number, results: Array<Object> }>}
 */
export async function searchRides(filters) {
  const res = await rideApi.searchRides(filters);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}

/**
 * Retrieves a single ride by ID.
 * GET /rides/{rideId}
 * @param {number|string} rideId
 * @returns {Promise<Object>}
 */
export async function getRideById(rideId) {
  const res = await rideApi.getRideById(rideId);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}

/**
 * Publishes a new ride.
 * POST /rides
 * @param {Object} rideData
 * @returns {Promise<Object>}
 */
export async function createRide(rideData) {
  const res = await rideApi.createRide(rideData);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}

/**
 * Updates an existing ride.
 * PUT /rides/{rideId}
 * @param {number|string} rideId
 * @param {Object} updates
 * @returns {Promise<Object>}
 */
export async function updateRide(rideId, updates) {
  const res = await rideApi.updateRide(rideId, updates);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}

/**
 * Cancels a ride.
 * DELETE /rides/{rideId}
 * @param {number|string} rideId
 * @returns {Promise<void>}
 */
export async function deleteRide(rideId) {
  const res = await rideApi.deleteRide(rideId);
  if (!res.success) throw new ApiError(res.error, res.status, res.code);
  return res.data;
}
