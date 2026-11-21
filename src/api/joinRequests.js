/**
 * Join request API (backend: /rides/{rideId}/join-requests).
 * CONTRACT for F3 – see src/api/README.md. Body below is a TEMPORARY mock.
 */
import { ApiError } from './apiError.js';
import { rides, CURRENT_USER_ID } from './mock/mockData.js';
import { clone, delay, nextId } from './mock/mockUtils.js';

/** Requests created during this session (the mock's "database table"). */
const joinRequests = [];

/**
 * Sends a join request for a ride. POST /rides/{rideId}/join-requests
 *
 * @param {number|string} rideId
 * @param {Object} [data] - Swagger: JoinRequestCreate { pickupWaypointIndex?, message? }
 * @returns {Promise<Object>} Swagger: JoinRequest (requestStatus = "PENDING")
 * @throws {ApiError} 404 ride not found, 409 no seats left or request already sent
 */
export async function createJoinRequest(rideId, data = {}) {
  await delay();
  const ride = rides.find((r) => r.rideId === Number(rideId));
  if (!ride) throw new ApiError(`Ride ${rideId} was not found`, 404, 'NOT_FOUND');

  const alreadySent = joinRequests.some(
    (r) => r.rideId === ride.rideId && r.passengerId === CURRENT_USER_ID,
  );
  if (alreadySent) {
    throw new ApiError('You have already requested to join this ride', 409, 'CONFLICT');
  }
  if (ride.availableSeats < 1) {
    throw new ApiError('No seats available for this ride', 409, 'CONFLICT');
  }

  const request = {
    requestId: nextId(joinRequests, 'requestId'),
    rideId: ride.rideId,
    passengerId: CURRENT_USER_ID,
    pickupWaypointIndex: data.pickupWaypointIndex ?? null,
    message: data.message ?? '',
    requestStatus: 'PENDING',
    requestTimestamp: new Date().toISOString(),
  };
  joinRequests.push(request);
  return clone(request);
}
