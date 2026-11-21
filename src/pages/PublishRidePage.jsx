/**
 * Driver publishes a new ride (story S-1; mockups M-1 form, M-3 invalid time).
 * Backend: POST /rides
 *
 * On success the user is taken to the new ride's page, which shows
 * "Ride Published Successfully!" (M-2).
 *
 * Note: M-1 has no seats field, but availableSeats is required by the
 * Swagger RideCreate schema and by story S-1, so the form includes it.
 */
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRide } from '../api/rides.js';
import Alert from '../components/Alert.jsx';
import { toIsoDateTime } from '../utils/formatters.js';

const INITIAL_FORM = {
  startLocation: '',
  stops: '',
  endLocation: 'AUTH Campus',
  date: '',
  time: '',
  availableSeats: '3',
  costPerPassenger: '',
  smokingAllowed: false,
  petsAllowed: false,
  womenOnly: false,
};

const PAST_TIME_MESSAGE = 'Invalid departure date and time. Must be in the future.';

/**
 * Converts the form fields to the Swagger RideCreate body.
 * @param {typeof INITIAL_FORM} form
 * @returns {Object}
 */
function toRideCreate(form) {
  const waypoints = form.stops
    .split(',')
    .map((stop) => stop.trim())
    .filter(Boolean)
    .map((stopName, index) => ({ stopName, stopIndex: index }));

  const body = {
    route: {
      startLocation: form.startLocation.trim(),
      endLocation: form.endLocation.trim(),
      waypoints,
    },
    departureDateTime: toIsoDateTime(form.date, form.time),
    availableSeats: Number(form.availableSeats),
    womenOnly: form.womenOnly,
    smokingAllowed: form.smokingAllowed,
    petsAllowed: form.petsAllowed,
  };
  if (form.costPerPassenger !== '') body.costPerPassenger = Number(form.costPerPassenger);
  return body;
}

export default function PublishRidePage() {
  const navigate = useNavigate();
  const dateInputRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState(null);
  const [isTimeInvalid, setIsTimeInvalid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (name === 'date' || name === 'time') setIsTimeInvalid(false);
  }

  /** S-1: "I should return at entering the departure date and time". */
  function showTimeError(message) {
    setError(message);
    setIsTimeInvalid(true);
    dateInputRef.current?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);

    // Check on the client first for instant feedback; the backend checks again.
    if (new Date(`${form.date}T${form.time}`).getTime() <= Date.now()) {
      showTimeError(PAST_TIME_MESSAGE);
      return;
    }

    setIsSubmitting(true);
    try {
      const ride = await createRide(toRideCreate(form));
      navigate(`/rides/${ride.rideId}`, { state: { published: true } });
    } catch (err) {
      setIsSubmitting(false);
      setError(err.message); // e.g. backend validation message (400)
    }
  }

  return (
    <section>
      <h1>Publish Ride</h1>

      {error && <Alert type="error">⚠ Error: {error}</Alert>}

      <form className="form card" onSubmit={handleSubmit}>
        <label className="field">
          Starting point
          <input
            name="startLocation"
            value={form.startLocation}
            onChange={handleChange}
            placeholder="e.g. Nikis Ave"
            required
          />
        </label>

        <label className="field">
          Intermediate stops <span className="muted">(optional, comma separated)</span>
          <input name="stops" value={form.stops} onChange={handleChange} placeholder="e.g. Tsimiski 10" />
        </label>

        <label className="field">
          Destination
          <input name="endLocation" value={form.endLocation} onChange={handleChange} required />
        </label>

        <div className="field-row">
          <label className="field">
            Date
            <input
              ref={dateInputRef}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              aria-invalid={isTimeInvalid}
              required
            />
          </label>
          <label className="field">
            Departure time
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              aria-invalid={isTimeInvalid}
              required
            />
          </label>
        </div>

        <div className="field-row">
          <label className="field">
            Available seats
            <input
              type="number"
              name="availableSeats"
              min="1"
              max="8"
              value={form.availableSeats}
              onChange={handleChange}
              required
            />
          </label>
          <label className="field">
            Cost per passenger (€)
            <input
              type="number"
              name="costPerPassenger"
              min="0"
              step="0.1"
              value={form.costPerPassenger}
              onChange={handleChange}
              placeholder="optional"
            />
          </label>
        </div>

        <label className="field-check">
          <input type="checkbox" name="smokingAllowed" checked={form.smokingAllowed} onChange={handleChange} />
          Smoking allowed
        </label>
        <label className="field-check">
          <input type="checkbox" name="petsAllowed" checked={form.petsAllowed} onChange={handleChange} />
          Pets allowed
        </label>
        <label className="field-check">
          <input type="checkbox" name="womenOnly" checked={form.womenOnly} onChange={handleChange} />
          Women only
        </label>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Publishing…' : 'Publish Ride'}
        </button>
      </form>
    </section>
  );
}
