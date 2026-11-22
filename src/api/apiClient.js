/**
 * Centralized Axios API client configuration for UniRide AUTH Frontend.
 * Configured with baseURL, mock SSO authentication headers, and request interceptors.
 * @module api/apiClient
 */

import axios from 'axios';

/**
 * Default baseURL pointing to the Express backend API.
 * Configurable via Vite environment variables (VITE_API_URL) with a fallback to localhost:5000.
 */
const BASE_URL = import.meta.env?.VITE_API_URL || 'http://localhost:5000/api/v1';

/**
 * Central Axios instance for all application HTTP requests.
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Request Interceptor: Automatically attaches authentication credentials.
 * Supports mock AUTH SSO by including 'X-User-Id': '1' by default for development (Requirement R-23),
 * and optionally attaches a Bearer token if stored in localStorage.
 */
apiClient.interceptors.request.use(
  (config) => {
    // 1. Attach development mock user ID header (defaults to user ID 1)
    const devUserId = localStorage.getItem('uniride_dev_user_id') || import.meta.env?.VITE_DEV_USER_ID || '1';
    config.headers['X-User-Id'] = devUserId;

    // 2. Attach SSO Bearer Token if present in storage or matching devUserId
    const defaultToken = `mock-auth-sso-token-${devUserId}`;
    const token = localStorage.getItem('uniride_sso_token') || defaultToken;
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
