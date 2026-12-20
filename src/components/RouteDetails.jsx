/**
 * "Route Details" section of the ride details card (mockup M-4): route,
 * stops, departure, duration, distance and the ride preference tags.
 */
import { formatDateTime } from '../utils/formatters.js';

/**
 * @param {Object} props
 * @param {Object} props.ride - Ride as returned by GET /rides/{rideId}
 */
export default function RouteDetails({ ride }) {
  const { route } = ride;
  // Intermediate stops, shown as one comma-separated line.
  const stops = route.waypoints?.map((w) => w.stopName).join(', ');

  return (
    <>
      <h2 className="section-title">Route Details</h2>
      <dl className="details">
        <dt>Route</dt>
        <dd>
          {route.startLocation} → {route.endLocation}
        </dd>
        {stops && (
          <>
            <dt>Stops</dt>
            <dd>{stops}</dd>
          </>
        )}
        <dt>Departure</dt>
        <dd>{formatDateTime(ride.departureDateTime)}</dd>
        {/* Duration and distance are optional in the API */}
        {route.estimatedDuration != null && (
          <>
            <dt>Duration</dt>
            <dd>{route.estimatedDuration} mins</dd>
          </>
        )}
        {route.distanceKm != null && (
          <>
            <dt>Distance</dt>
            <dd>{route.distanceKm} km</dd>
          </>
        )}
      </dl>

      {/* Ride preferences */}
      <ul className="ride-card-tags">
        <li>{ride.smokingAllowed ? 'Smoking' : 'No smoking'}</li>
        <li>{ride.petsAllowed ? 'Pets' : 'No pets'}</li>
        {ride.womenOnly && <li>Women only</li>}
      </ul>
    </>
  );
}
