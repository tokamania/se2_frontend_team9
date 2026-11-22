/**
 * User API Service module.
 * Wraps all User-related endpoints (/users) defined in Swagger specification.
 * @module api/userApi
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
 * Retrieves the full profile of the currently authenticated user.
 * GET /users/me
 *
 * @async
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getMyProfile = async () => {
  try {
    const response = await apiClient.get('/users/me');
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'User profile retrieved successfully',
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
 * Updates editable profile fields of the currently authenticated user.
 * PUT /users/me
 *
 * @async
 * @param {Object} updateData - Profile fields to update (e.g., { phone, firstName, lastName, profilePicture })
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const updateMyProfile = async (updateData) => {
  try {
    const response = await apiClient.put('/users/me', updateData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Profile updated successfully',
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
 * Retrieves a user's public profile by their ID (GDPR-safe filtered view).
 * GET /users/{userId}
 *
 * @async
 * @param {number|string} userId - Target user unique ID
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getUserById = async (userId) => {
  try {
    const response = await apiClient.get(`/users/${userId}`);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'User retrieved successfully',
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
 * Lists all saved favourite routes for the authenticated user.
 * GET /users/me/favourite-routes
 *
 * @async
 * @returns {Promise<{ success: boolean, data: Array<Object>|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const getFavouriteRoutes = async () => {
  try {
    const response = await apiClient.get('/users/me/favourite-routes');
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Favourite routes retrieved successfully',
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
 * Saves a new favourite route for the authenticated user.
 * POST /users/me/favourite-routes
 *
 * @async
 * @param {Object} routeData - Favourite route details
 * @param {string} routeData.origin - Starting location (e.g., "Kamara")
 * @param {string} routeData.destination - Ending location (e.g., "AUTH Campus")
 * @param {string} [routeData.label] - Custom user label
 * @returns {Promise<{ success: boolean, data: Object|null, error: string|null, message?: string }>} Standardized response envelope
 */
export const addFavouriteRoute = async (routeData) => {
  try {
    const response = await apiClient.post('/users/me/favourite-routes', routeData);
    return {
      success: true,
      data: response.data.data,
      error: null,
      message: response.data.message || 'Favourite route created successfully',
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
 * Deletes a saved favourite route by ID.
 * DELETE /users/me/favourite-routes/{favouriteRouteId}
 *
 * @async
 * @param {number|string} favouriteRouteId - ID of the favourite route to delete
 * @returns {Promise<{ success: boolean, data: null, error: string|null, message?: string }>} Standardized response envelope
 */
export const deleteFavouriteRoute = async (favouriteRouteId) => {
  try {
    const response = await apiClient.delete(`/users/me/favourite-routes/${favouriteRouteId}`);
    return {
      success: true,
      data: null,
      error: null,
      message: response.data.message || 'Favourite route deleted successfully',
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: getErrorMessage(error),
    };
  }
};
