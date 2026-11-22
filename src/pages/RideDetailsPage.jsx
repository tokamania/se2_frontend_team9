/**
 * Details of one ride (story S-2; mockups M-4 details, M-5 pending approval,
 * M-2 "Ride Published Successfully!" after publishing).
 *
 * Backend: GET /rides/{rideId}, GET /users/{driverId}, GET /users/me,
 *          POST /rides/{rideId}/join-requests (passenger), DELETE /rides/{rideId} (driver)
 *
 * Passengers see "Request to Join" (sent requests are remembered by
 * JoinRequestsProvider); the driver of the ride sees "Cancel Ride";
 * after a completed ride passengers can go to the rating screen.
 */
import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { deleteRide } from '../api/rides.js';
import Alert from '../components/Alert.jsx';
import useJoinRequests from '../hooks/useJoinRequests.js';
import useRideDetails from '../hooks/useRideDetails.js';
import { formatDateTime, formatPrice } from '../utils/formatters.js';

/**
 * The key makes React create a fresh RideDetails when the id in the URL
 * changes, so join/cancel state of one ride never leaks into another.
 */
export default function RideDetailsPage() {
  const { rideId } = useParams();
  return <RideDetails key={rideId} rideId={rideId} />;
}

function RideDetails({ rideId }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { ride, driver, currentUser, isLoading, error } = useRideDetails(rideId);
  const { requestToJoin, getRequest } = useJoinRequests();

  // A request sent earlier is remembered app-wide, so it survives leaving this page.
  const myRequest = getRequest(rideId);
  const [isJoining, setIsJoining] = useState(false);
  const joinStatus = myRequest ? 'pending' : isJoining ? 'sending' : 'idle';
  // 'idle' | 'sending' | 'cancelled' (driver cancels the ride)
  const [cancelStatus, setCancelStatus] = useState('idle');
  const [actionError, setActionError] = useState(null);

  // location.key is 'default' when the page was opened directly (no history to go back to).
  const goBack = () => (location.key === 'default' ? navigate('/search') : navigate(-1));

  async function handleJoin() {
    setIsJoining(true);
    setActionError(null);
    try {
      await requestToJoin(rideId);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setIsJoining(false);
    }
  }

  async function handleCancel() {
    if (!window.confirm('Cancel this ride? Booked passengers will be notified.')) return;
    setCancelStatus('sending');
    setActionError(null);
    try {
      await deleteRide(rideId);
      setCancelStatus('cancelled');
    } catch (err) {
      setActionError(err.message);
      setCancelStatus('idle');
    }
  }

  if (isLoading) return <p className="muted">Loading ride…</p>;

  if (error) {
    return (
      <section>
        <Alert type="error">{error}</Alert>
        <Link to="/search">Back to search</Link>
      </section>
    );
  }

  if (cancelStatus === 'cancelled') {
    return (
      <section>
        <Alert type="success">Your ride has been cancelled.</Alert>
        <Link to="/search">Back to search</Link>
      </section>
    );
  }

  const { route, car } = ride;
  const isOwnRide = currentUser.userId === ride.driverId;
  const stops = route.waypoints?.map((w) => w.stopName).join(', ');

  return (
    <section>
      <button type="button" className="link-button" onClick={goBack}>
        ← Back
      </button>

      {location.state?.published && <Alert type="success">✓ Ride Published Successfully!</Alert>}

      <h1>{isOwnRide ? 'Your Ride' : 'Available Ride Details'}</h1>

      <article className="card">
        <div className="driver">
          <span className="avatar" aria-hidden="true">
            {(driver.fullName ? driver.fullName.charAt(0) : driver.firstName?.charAt(0)) || '?'}
          </span>
          <div>
            <p className="driver-name">
              {isOwnRide
                ? `${driver.fullName || `${driver.firstName || ''} ${driver.lastName || ''}`.trim()} (You)`
                : driver.fullName || `${driver.firstName || ''} ${driver.lastName || ''}`.trim()}{' '}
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

        <ul className="ride-card-tags">
          <li>{ride.smokingAllowed ? 'Smoking' : 'No smoking'}</li>
          <li>{ride.petsAllowed ? 'Pets' : 'No pets'}</li>
          {ride.womenOnly && <li>Women only</li>}
        </ul>

        <h2 className="section-title">Price and Join Request</h2>
        {actionError && <Alert type="error">{actionError}</Alert>}

        <div className="ride-card-footer">
          <span>
            <strong>{formatPrice(ride.costPerPassenger)}</strong> · {ride.availableSeats} seats left
          </span>
          <RideAction
            ride={ride}
            isOwnRide={isOwnRide}
            joinStatus={joinStatus}
            cancelStatus={cancelStatus}
            onJoin={handleJoin}
            onCancel={handleCancel}
          />
        </div>
      </article>
    </section>
  );
}

/** The single action button that fits the ride's status and the user's role. */
function RideAction({ ride, isOwnRide, joinStatus, cancelStatus, onJoin, onCancel }) {
  if (ride.status === 'CANCELED') return <span className="muted">Cancelled</span>;

  if (ride.status === 'COMPLETED') {
    return isOwnRide ? (
      <span className="muted">Completed</span>
    ) : (
      <Link className="btn btn-primary" to={`/rides/${ride.rideId}/rate`}>
        Rate driver
      </Link>
    );
  }

  if (isOwnRide) {
    return (
      <button type="button" className="btn btn-danger" onClick={onCancel} disabled={cancelStatus === 'sending'}>
        {cancelStatus === 'sending' ? 'Cancelling…' : 'Cancel Ride'}
      </button>
    );
  }

  if (joinStatus === 'pending') {
    return (
      <button type="button" className="btn btn-secondary" disabled>
        ⏱ Pending Approval
      </button>
    );
  }

  if (ride.availableSeats < 1) {
    return (
      <button type="button" className="btn btn-primary" disabled>
        No seats left
      </button>
    );
  }

  return (
    <button type="button" className="btn btn-primary" onClick={onJoin} disabled={joinStatus === 'sending'}>
      {joinStatus === 'sending'
        ? 'Sending…'
        : `Request to Join${ride.costPerPassenger != null ? ` (${formatPrice(ride.costPerPassenger)})` : ''}`}
    </button>
  );
}
