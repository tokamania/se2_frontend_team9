/**
 * Rate the driver after a completed ride (story S-3; mockups M-7 form,
 * M-8 blocked comment warning, M-9 success).
 *
 * Backend: GET /rides/{rideId}, GET /users/{driverId}, GET /users/me, POST /ratings
 */
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createRating } from '../api/ratings.js';
import Alert from '../components/Alert.jsx';
import Modal from '../components/Modal.jsx';
import StarRating from '../components/StarRating.jsx';
import useRideDetails from '../hooks/useRideDetails.js';
import { formatPrice } from '../utils/formatters.js';

const MAX_COMMENT_LENGTH = 300;

/** Fresh state per ride id (same reason as in RideDetailsPage). */
export default function RateRidePage() {
  const { rideId } = useParams();
  return <RateRide key={rideId} rideId={rideId} />;
}

function RateRide({ rideId }) {
  const navigate = useNavigate();
  const { ride, driver, currentUser, isLoading, error } = useRideDetails(rideId);

  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  // null | { type: 'success' } | { type: 'blocked', message }
  const [modal, setModal] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await createRating({
        reviewedId: ride.driverId,
        rideId: ride.rideId,
        stars,
        comment: comment.trim(),
      });
      setModal({ type: 'success' });
    } catch (err) {
      // 422 = comment blocked by community guidelines (Swagger POST /ratings, mockup M-8).
      if (err.status === 422) setModal({ type: 'blocked', message: err.message });
      else setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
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

  const firstName = driver.fullName ? driver.fullName.split(' ')[0] : driver.firstName || 'Driver';
  const { route, car } = ride;

  if (currentUser.userId === ride.driverId) {
    return <Alert type="info">You are the driver of this ride, so there is no one to rate here.</Alert>;
  }
  if (ride.status !== 'COMPLETED') {
    return (
      <section>
        <Alert type="info">You can rate this ride once it has been completed.</Alert>
        <Link to={`/rides/${ride.rideId}`}>Back to ride</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Ride Completed!</h1>

      <form className="card form" onSubmit={handleSubmit}>
        <div className="driver">
          <span className="avatar" aria-hidden="true">
            {(driver.fullName ? driver.fullName.charAt(0) : driver.firstName?.charAt(0)) || '?'}
          </span>
          <div>
            <p className="driver-name">
              {driver.fullName || `${driver.firstName || ''} ${driver.lastName || ''}`.trim() || 'Driver'}{' '}
              {driver.averageRating != null && (
                <span className="rating">★ {driver.averageRating.toFixed(1)}</span>
              )}
            </p>
            {car && (
              <p className="muted">
                {car.model}, {car.licensePlate}
              </p>
            )}
          </div>
        </div>

        <dl className="details">
          <dt>From</dt>
          <dd>{route.startLocation}</dd>
          <dt>To</dt>
          <dd>{route.endLocation}</dd>
          {route.estimatedDuration != null && (
            <>
              <dt>Duration</dt>
              <dd>{route.estimatedDuration} min</dd>
            </>
          )}
          {route.distanceKm != null && (
            <>
              <dt>Distance</dt>
              <dd>{route.distanceKm} km</dd>
            </>
          )}
        </dl>

        <h2 className="section-title center">Rate {firstName}</h2>
        <StarRating value={stars} onChange={setStars} />
        <p className="muted center">{stars ? `${stars} / 5` : 'Tap to Rate'}</p>

        <label className="field">
          Comment <span className="muted">(optional)</span>
          <textarea
            rows="4"
            maxLength={MAX_COMMENT_LENGTH}
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Share your experience about the ride…"
          />
          <span className="muted counter">
            {comment.length}/{MAX_COMMENT_LENGTH}
          </span>
        </label>

        <p className="total">
          <span>Total</span>
          <strong>{formatPrice(ride.costPerPassenger)}</strong>
        </p>

        {submitError && <Alert type="error">{submitError}</Alert>}

        <button type="submit" className="btn btn-primary" disabled={stars === 0 || isSubmitting}>
          {isSubmitting ? 'Submitting…' : 'Submit Rating'}
        </button>
      </form>

      {modal?.type === 'blocked' && (
        <Modal title="⚠ Submission Blocked" type="error" buttonLabel="OK" onClose={() => setModal(null)}>
          <p>{modal.message}</p>
        </Modal>
      )}

      {modal?.type === 'success' && (
        <Modal title="✓ Rating Submitted Successfully!" buttonLabel="Continue" onClose={() => navigate('/search')}>
          <p>Thank you for your valuable feedback. The driver&apos;s average rating has been updated.</p>
        </Modal>
      )}
    </section>
  );
}
