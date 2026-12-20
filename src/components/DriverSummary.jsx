/**
 * Driver block of the ride details card (mockup M-4): avatar initial, name,
 * average rating, verified badge and car.
 */

/** Full name of the driver, built from first/last name when fullName is missing. */
function getDriverName(driver) {
  return driver.fullName || `${driver.firstName || ''} ${driver.lastName || ''}`.trim();
}

/**
 * @param {Object} props
 * @param {Object} props.driver - Driver as returned by GET /users/{driverId}
 * @param {Object} [props.car] - Car of the ride (model, licensePlate)
 * @param {boolean} props.isOwnRide - True when the current user is the driver
 */
export default function DriverSummary({ driver, car, isOwnRide }) {
  const name = getDriverName(driver);

  return (
    <div className="driver">
      <span className="avatar" aria-hidden="true">
        {(driver.fullName ? driver.fullName.charAt(0) : driver.firstName?.charAt(0)) || '?'}
      </span>
      <div>
        <p className="driver-name">
          {/* The driver sees "(You)" next to their own name */}
          {isOwnRide ? `${name} (You)` : name}{' '}
          {driver.averageRating != null && (
            <span className="rating">★ {driver.averageRating.toFixed(1)}</span>
          )}
          {driver.isVerified && <span className="verified"> ✓ Verified</span>}
        </p>
        {car && (
          <p className="muted">
            {car.model} ({car.licensePlate})
          </p>
        )}
      </div>
    </div>
  );
}
