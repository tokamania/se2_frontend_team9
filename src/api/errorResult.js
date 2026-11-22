/**
 * Converts an Axios error into the failed-result object returned by the
 * service modules (rideApi, userApi, bookingApi).
 *
 * Keeps the HTTP status and the backend error code, not only the message,
 * so pages can react to specific errors (e.g. 422 → "Submission Blocked", M-8).
 *
 * @module api/errorResult
 */

/**
 * @param {import('axios').AxiosError} error
 * @returns {{ success: false, data: null, error: string, status: number, code: string }}
 *   status is 0 and code 'NETWORK_ERROR' when the backend did not answer.
 */
export function toErrorResult(error) {
  const { response } = error;

  if (!response) {
    return {
      success: false,
      data: null,
      error: 'Cannot reach the server. Is the backend running?',
      status: 0,
      code: 'NETWORK_ERROR',
    };
  }

  // Backend envelope: { success: false, data: null, error: { code, details }, message }
  return {
    success: false,
    data: null,
    error: response.data?.message || error.message || 'An unknown error occurred',
    status: response.status,
    code: response.data?.error?.code || 'UNKNOWN_ERROR',
  };
}
