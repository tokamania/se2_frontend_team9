/**
 * Ride API Service module.
 * Wraps all Ride-related endpoints (/rides) defined in Swagger specification.
 * @module api/rideApi
 */

import apiClient from './apiClient.js';

/**
 * Standard helper to extract error message from Axios response or Error object.
 * @param {Error} error
 * @returns {string} Human-readable error message
 */
const getErrorMessage = (error) => {
  return error.response?.data?.message || error.response?.data?.error?.message || error.message || 'An unknown error occurred';
};

/**
 * Publishes a new campus ride.
 * POST /rides
 *
 * @async
 * @param {Object} rideData - Ride creation payload
 * @param {Object} rideData.route - Route information { startLocation, endLocation, distanceKm?, estimatedDuration?, waypoints? }
 * @param {string} rideData.departureDateTime - ISO 8601 date-time string in the future
 * @param {number} rideData.availableSeats - Total passenger capacity (positive integer)
 * @param {number} [rideData.costPerPassenger] - Cost contribution per passenger
 * @param {Object} [rideData.car] - Vehicle information { model, color, licensePlate, capacity }
 * @param {boolean} [rideData.womenOnly=false] - Only women passengers allowed
 * @param {boolean} [rideData.smokingAllowed=false] - Smoking policy
 * @param {boolean} [rideData.petsAllowed=false] - Pets policy
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const createRide = async (rideData) => {
  try {
    const response = await apiClient.post('/rides', rideData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Ride created successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};

/**
 * Searches for available rides matching query filters.
 * GET /rides/search
 *
 * @async
 * @param {Object} filters - Search query parameters
 * @param {string} [filters.origin] - Origin location prefix (e.g. "Kamara")
 * @param {string} [filters.destination] - Destination location prefix (e.g. "AUTH Campus")
 * @param {string} [filters.arrivalTime] - Target arrival ISO date-time string
 * @param {string} [filters.date] - Date string (YYYY-MM-DD)
 * @param {boolean} [filters.womenOnly] - Filter for women-only rides
 * @returns {Promise<{ success: boolean, data: { count: number, results: Array<Object> }|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const searchRides = async (filters = {}) => {
  try {
    const response = await apiClient.get('/rides/search', { params: filters });
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Search completed successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};

/**
 * Calculates fair fuel cost estimate for a route and number of passengers.
 * GET /rides/cost-estimate
 *
 * @async
 * @param {Object} params - Estimation query parameters
 * @param {string} [params.origin] - Starting point
 * @param {string} [params.destination] - Ending point
 * @param {number} [params.passengers=1] - Number of passengers sharing the cost
 * @param {number} [params.distanceKm] - Direct distance in km if known
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getCostEstimate = async (params = {}) => {
  try {
    const response = await apiClient.get('/rides/cost-estimate', { params });
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Cost estimated successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};

/**
 * Retrieves details for a specific ride by ID.
 * GET /rides/{rideId}
 *
 * @async
 * @param {number|string} rideId - Unique ride identifier
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getRideById = async (rideId) => {
  try {
    const response = await apiClient.get(`/rides/${rideId}`);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Ride retrieved successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};

/**
 * Updates ride details or status (only by owner driver).
 * PUT /rides/{rideId}
 *
 * @async
 * @param {number|string} rideId - Unique ride identifier
 * @param {Object} updateData - Fields to update (e.g. status, departureDateTime, availableSeats)
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const updateRide = async (rideId, updateData) => {
  try {
    const response = await apiClient.put(`/rides/${rideId}`, updateData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Ride updated successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};

/**
 * Cancels/deletes a scheduled ride by ID.
 * DELETE /rides/{rideId}
 *
 * @async
 * @param {number|string} rideId - Unique ride identifier
 * @returns {Promise<{ success: boolean, data: null, error: string|null, message?: string }>} Standardized response envelope
 */
export const deleteRide = async (rideId) => {
  try {
    const response = await apiClient.delete(`/rides/${rideId}`);
    return {
      success: true,
      data: null,
      error: null,
      message: response.data.message || 'Ride canceled successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};
