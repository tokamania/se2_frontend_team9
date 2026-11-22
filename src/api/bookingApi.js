/**
 * Booking, Ratings and Notifications API Service module.
 * Wraps all JoinRequest, Rating, and Notification endpoints defined in Swagger specification.
 * @module api/bookingApi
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
 * Submits a new join request for a ride as a passenger.
 * POST /rides/{rideId}/join-requests
 *
 * @async
 * @param {number|string} rideId - Unique ride ID
 * @param {Object} [requestData={}] - Request payload
 * @param {number} [requestData.pickupWaypointIndex=0] - Pickup stop index
 * @param {string} [requestData.message] - Note to driver
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const createJoinRequest = async (rideId, requestData = {}) => {
  try {
    const response = await apiClient.post(`/rides/${rideId}/join-requests`, requestData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Join request submitted successfully',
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
 * Retrieves all join requests submitted for a specific ride (driver access).
 * GET /rides/{rideId}/join-requests
 *
 * @async
 * @param {number|string} rideId - Unique ride ID
 * @returns {Promise<{ success: boolean, data: Array<Object>|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getJoinRequestsForRide = async (rideId) => {
  try {
    const response = await apiClient.get(`/rides/${rideId}/join-requests`);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Join requests retrieved successfully',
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
 * Driver accepts or rejects a join request, dynamically decrementing available seats.
 * PUT /join-requests/{requestId}
 *
 * @async
 * @param {number|string} requestId - Unique join request ID
 * @param {'ACCEPTED'|'REJECTED'} status - Decision status
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const updateJoinRequestStatus = async (requestId, status) => {
  try {
    const response = await apiClient.put(`/join-requests/${requestId}`, { status });
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Join request status updated',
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
 * Passenger cancels an active join request.
 * DELETE /join-requests/{requestId}
 *
 * @async
 * @param {number|string} requestId - Unique join request ID
 * @returns {Promise<{ success: boolean, data: null, error: string|null, message?: string }>} Standardized response envelope
 */
export const cancelJoinRequest = async (requestId) => {
  try {
    const response = await apiClient.delete(`/join-requests/${requestId}`);
    return {
      success: true,
      data: null,
      error: null,
      message: response.data.message || 'Join request canceled successfully',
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
 * Submits a rating and review for another user after a completed ride.
 * POST /ratings
 *
 * @async
 * @param {Object} ratingData - Rating payload
 * @param {number} ratingData.reviewedId - User ID being rated
 * @param {number} [ratingData.rideId] - Ride ID
 * @param {number} ratingData.stars - Score from 1 to 5
 * @param {string} [ratingData.comment] - Review comment text (subject to community guideline checks)
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const createRating = async (ratingData) => {
  try {
    const response = await apiClient.post('/ratings', ratingData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Rating submitted successfully',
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
 * Retrieves all ratings received by a specific user.
 * GET /users/{userId}/ratings
 *
 * @async
 * @param {number|string} userId - User ID
 * @param {Object} [params] - Query pagination parameters { page, pageSize }
 * @returns {Promise<{ success: boolean, data: Array<Object>|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getUserRatings = async (userId, params = {}) => {
  try {
    const response = await apiClient.get(`/users/${userId}/ratings`, { params });
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'User ratings retrieved successfully',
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
 * Retrieves notifications feed for the current user.
 * GET /users/me/notifications
 *
 * @async
 * @returns {Promise<{ success: boolean, data: Array<Object>|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getMyNotifications = async () => {
  try {
    const response = await apiClient.get('/users/me/notifications');
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Notifications retrieved successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};
