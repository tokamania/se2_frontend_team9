/**
 * TEMPORARY helpers that make the mock API behave like a real network call.
 * Delete in F3 together with mockData.js.
 */

/**
 * Waits a little so loading states are visible during development.
 * @param {number} [ms=400]
 * @returns {Promise<void>}
 */
export const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Returns a deep copy, so components can never mutate the mock "database"
 * (a real API also returns fresh objects on every call).
 * @template T
 * @param {T} value
 * @returns {T}
 */
export const clone = (value) => structuredClone(value);

/**
 * Next numeric id for a collection, like backend getNextId().
 * @param {Array<Object>} collection
 * @param {string} idField
 * @returns {number}
 */
export const nextId = (collection, idField) =>
  collection.reduce((max, item) => Math.max(max, Number(item[idField]) || 0), 0) + 1;
