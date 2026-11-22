/**
 * Search for rides (story S-2; mockups M-4 form, M-2 results, M-6 no results).
 * Backend: GET /rides/search
 *
 * The submitted search is stored in the URL (?origin=...&date=...), so the
 * browser Back button from a ride's page returns to the same results.
 */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchRides } from '../api/rides.js';
import Alert from '../components/Alert.jsx';
import RideCard from '../components/RideCard.jsx';
import { toIsoDateTime } from '../utils/formatters.js';

/** Reads the form fields from the URL query string. */
function readForm(searchParams) {
  return {
    origin: searchParams.get('origin') ?? '',
    date: searchParams.get('date') ?? '',
    time: searchParams.get('time') ?? '',
    womenOnly: searchParams.get('womenOnly') === 'true',
  };
}

export default function SearchRidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [form, setForm] = useState(() => readForm(searchParams));
  const [refreshCount, setRefreshCount] = useState(0);
  // Last finished request: which request it was (key) and what came back.
  const [result, setResult] = useState({ key: null, data: null, error: null });

  const query = searchParams.toString();
  const hasSearch = Boolean(searchParams.get('origin'));
  const requestKey = `${query}#${refreshCount}`;
  // Loading is derived: a search exists but its result has not arrived yet.
  const isLoading = hasSearch && result.key !== requestKey;

  useEffect(() => {
    const params = new URLSearchParams(query);
    if (!params.get('origin')) return undefined;

    // Ignore the answer if the user started a newer search meanwhile.
    let ignore = false;
    const filters = {
      origin: params.get('origin'),
      date: params.get('date'),
      arrivalTime: toIsoDateTime(params.get('date'), params.get('time')),
      womenOnly: params.get('womenOnly') === 'true',
    };

    searchRides(filters)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data, error: null });
      })
      .catch((error) => {
        if (!ignore) setResult({ key: requestKey, data: null, error: error.message });
      });

    return () => {
      ignore = true;
    };
  }, [query, requestKey]);

  /** Updates one form field (controlled inputs). */
  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const params = {
      origin: form.origin.trim(),
      date: form.date,
      time: form.time,
    };
    if (form.womenOnly) params.womenOnly = 'true';

    // Change only ONE thing per submit, otherwise the effect runs twice
    // (once with the old URL, once with the new one):
    // - new criteria → update the URL (the effect reacts to it)
    // - same criteria → the URL would not change, so bump the counter to search again
    if (new URLSearchParams(params).toString() === query) {
      setRefreshCount((n) => n + 1);
    } else {
      setSearchParams(params);
    }
  }

  const rides = result.key === requestKey ? result.data?.results : null;

  return (
    <section>
      <h1>Search for Ride</h1>

      <form className="form card" onSubmit={handleSubmit}>
        <label className="field">
          Starting point
          <input
            name="origin"
            value={form.origin}
            onChange={handleChange}
            placeholder="e.g. Kamara"
            required
          />
        </label>

        <div className="field-row">
          <label className="field">
            Date
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </label>
          <label className="field">
            Arrive by
            <input type="time" name="time" value={form.time} onChange={handleChange} required />
          </label>
        </div>

        <label className="field-check">
          <input
            type="checkbox"
            name="womenOnly"
            checked={form.womenOnly}
            onChange={handleChange}
          />
          Women only rides
        </label>

        <p className="muted">Destination: AUTH Campus</p>

        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </form>

      {isLoading && <p className="muted">Loading rides…</p>}

      {!isLoading && result.error && <Alert type="error">{result.error}</Alert>}

      {!isLoading && rides?.length === 0 && (
        <div className="card empty-state">
          <h2>No rides found for this criteria</h2>
          <p className="muted">
            We couldn&apos;t find any current rides that fit your route. Try another time or
            starting point, or refresh the search.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setRefreshCount((n) => n + 1)}>
            Refresh Search
          </button>
        </div>
      )}

      {!isLoading && rides?.length > 0 && (
        <>
          <h2 className="section-title">Ride Search Results ({rides.length})</h2>
          {rides.map((ride) => (
            <RideCard key={ride.rideId} ride={ride} />
          ))}
        </>
      )}
    </section>
  );
}
