/**
 * Summary of one ride in the search results (layout of mockup M-2).
 *
 * @param {Object} props
 * @param {Object} props.ride - Swagger: Ride
 */
import { Link } from 'react-router-dom';
import { formatDateTime, formatPrice } from '../utils/formatters.js';

export default function RideCard({ ride }) {
  const { route } = ride;
  const stops = route.waypoints?.map((w) => w.stopName).join(', ');

  return (
    <article className="card ride-card">
      <h2 className="ride-card-route">
        {route.startLocation} → {route.endLocation}
      </h2>

      {stops && <p className="muted">Stops: {stops}</p>}

      <p>Departure: {formatDateTime(ride.departureDateTime)}</p>

      <ul className="ride-card-tags">
        <li>{ride.smokingAllowed ? 'Smoking' : 'No smoking'}</li>
        <li>{ride.petsAllowed ? 'Pets' : 'No pets'}</li>
        {ride.womenOnly && <li>Women only</li>}
        {ride.status !== 'SCHEDULED' && <li className="tag-status">{ride.status}</li>}
      </ul>

      <div className="ride-card-footer">
        <span>
          <strong>{formatPrice(ride.costPerPassenger)}</strong> · {ride.availableSeats} seats left
        </span>
        <Link className="btn btn-primary" to={`/rides/${ride.rideId}`}>
          View ride
        </Link>
      </div>
    </article>
  );
}
