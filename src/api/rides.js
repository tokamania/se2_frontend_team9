/**
 * Ride API (backend: /rides).
 *
 * CONTRACT for F3: keep these names, parameters and return values.
 * Replace only the function bodies with Axios calls that return the
 * envelope's `data` and throw ApiError on failure (see src/api/README.md).
 * The current bodies are TEMPORARY mocks that mimic the backend.
 */
import { ApiError } from './apiError.js';
import { rides, CURRENT_USER_ID } from './mock/mockData.js';
import { clone, delay, nextId } from './mock/mockUtils.js';

/**
 * Searches rides. GET /rides/search
 *
 * @param {Object} filters
 * @param {string} filters.origin - Starting point, partial match (e.g. "Kam")
 * @param {string} filters.arrivalTime - ISO date-time; rides must arrive by then
 * @param {string} [filters.date] - YYYY-MM-DD
 * @param {boolean} [filters.womenOnly] - Only women-only rides when true
 * @returns {Promise<{count: number, results: Array<Object>}>} Swagger: RideSearchResults
 */
export async function searchRides(filters) {
  await delay();
  const { origin, arrivalTime, date, womenOnly } = filters;

  const results = rides.filter((ride) => {
    if (origin && !ride.route.startLocation.toLowerCase().includes(origin.toLowerCase())) {
      return false;
    }
    if (date && !ride.departureDateTime.startsWith(date)) return false;
    if (womenOnly && !ride.womenOnly) return false;
    if (arrivalTime) {
      const arrival =
        new Date(ride.departureDateTime).getTime() + ride.route.estimatedDuration * 60_000;
      if (arrival > new Date(arrivalTime).getTime()) return false;
    }
    return true;
  });

  return { count: results.length, results: clone(results) };
}

/**
 * Gets one ride. GET /rides/{rideId}
 *
 * @param {number|string} rideId
 * @returns {Promise<Object>} Swagger: Ride
 * @throws {ApiError} 404 when the ride does not exist
 */
export async function getRideById(rideId) {
  await delay();
  const ride = rides.find((r) => r.rideId === Number(rideId));
  if (!ride) throw new ApiError(`Ride ${rideId} was not found`, 404, 'NOT_FOUND');
  return clone(ride);
}

/**
 * Publishes a ride as the current user. POST /rides
 *
 * @param {Object} rideData - Swagger: RideCreate
 *   { route: { startLocation, endLocation, waypoints[] }, departureDateTime,
 *     availableSeats, costPerPassenger?, womenOnly?, smokingAllowed?, petsAllowed? }
 * @returns {Promise<Object>} The created Ride
 * @throws {ApiError} 400 when the departure time is not in the future
 */
export async function createRide(rideData) {
  await delay();
  if (new Date(rideData.departureDateTime).getTime() <= Date.now()) {
    throw new ApiError(
      'Invalid departure date and time. Must be in the future.',
      400,
      'VALIDATION_ERROR',
    );
  }
  const ride = {
    ...clone(rideData),
    rideId: nextId(rides, 'rideId'),
    driverId: CURRENT_USER_ID,
    status: 'SCHEDULED',
  };
  rides.push(ride);
  return clone(ride);
}

/**
 * Updates a ride of the current user. PUT /rides/{rideId}
 *
 * @param {number|string} rideId
 * @param {Object} updates - Swagger: RideUpdate (any subset of editable fields)
 * @returns {Promise<Object>} The updated Ride
 * @throws {ApiError} 404 not found, 403 not the driver
 */
export async function updateRide(rideId, updates) {
  await delay();
  const ride = rides.find((r) => r.rideId === Number(rideId));
  if (!ride) throw new ApiError(`Ride ${rideId} was not found`, 404, 'NOT_FOUND');
  if (ride.driverId !== CURRENT_USER_ID) {
    throw new ApiError('Only the driver can edit this ride', 403, 'FORBIDDEN');
  }
  Object.assign(ride, clone(updates));
  return clone(ride);
}

/**
 * Deletes (cancels) a ride of the current user. DELETE /rides/{rideId}
 *
 * @param {number|string} rideId
 * @returns {Promise<void>}
 * @throws {ApiError} 404 not found, 403 not the driver
 */
export async function deleteRide(rideId) {
  await delay();
  const index = rides.findIndex((r) => r.rideId === Number(rideId));
  if (index === -1) throw new ApiError(`Ride ${rideId} was not found`, 404, 'NOT_FOUND');
  if (rides[index].driverId !== CURRENT_USER_ID) {
    throw new ApiError('Only the driver can cancel this ride', 403, 'FORBIDDEN');
  }
  rides.splice(index, 1);
}
