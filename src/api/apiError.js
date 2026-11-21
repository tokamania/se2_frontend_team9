/**
 * Error type thrown by every function in src/api.
 *
 * Components never see Axios/HTTP details: they only catch ApiError and
 * show `error.message`. The backend already sends a human-readable
 * `message` in its { success, data, error, message } envelope.
 */
export class ApiError extends Error {
  /**
   * @param {string} message - Text safe to show to the user
   * @param {number} [status=500] - HTTP status code (e.g. 400, 404, 409)
   * @param {string} [code='INTERNAL_ERROR'] - Backend error code (error.code)
   */
  constructor(message, status = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}
