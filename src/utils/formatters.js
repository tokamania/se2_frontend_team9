/**
 * Display and conversion helpers shared by the pages.
 * Dates from the backend are ISO strings in UTC ("...Z"); the browser
 * shows them in the user's local time zone.
 */

const DATE_TIME_FORMAT = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

/**
 * "2026-11-25T08:30:00.000Z" → "Wed 25 Nov, 10:30" (Greek local time).
 * @param {string} isoString
 * @returns {string}
 */
export function formatDateTime(isoString) {
  return DATE_TIME_FORMAT.format(new Date(isoString));
}

/**
 * 1.5 → "€1.50". costPerPassenger is optional in RideCreate, so a missing
 * price is shown as text instead of a misleading "€0.00".
 * @param {number|null|undefined} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  if (amount == null) return 'Price not set';
  return `€${Number(amount).toFixed(2)}`;
}

/**
 * Combines <input type="date"> and <input type="time"> values (local time)
 * into the ISO date-time string the backend expects.
 * "2026-11-25" + "11:00" → "2026-11-25T09:00:00.000Z" (Athens is UTC+2).
 * @param {string} date - YYYY-MM-DD
 * @param {string} time - HH:MM
 * @returns {string}
 */
export function toIsoDateTime(date, time) {
  return new Date(`${date}T${time}`).toISOString();
}
