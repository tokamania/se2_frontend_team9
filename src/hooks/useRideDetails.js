/**
 * Loads everything a ride page needs: the ride, its driver and the current user.
 * Shared by RideDetailsPage and RateRidePage.
 *
 * Endpoints: GET /rides/{rideId}, GET /users/{driverId}, GET /users/me
 */
import { useCallback, useEffect, useState } from 'react';
import { getRideById } from '../api/rides.js';
import { getCurrentUser, getUserById } from '../api/users.js';

/**
 * @param {string} rideId - From the URL (useParams)
 * @returns {{
 *   ride: Object|null, driver: Object|null, currentUser: Object|null,
 *   isLoading: boolean, error: string|null, reload: () => void
 * }}
 */
export default function useRideDetails(rideId) {
  const [reloadCount, setReloadCount] = useState(0);
  const [state, setState] = useState({ key: null, ride: null, driver: null, currentUser: null, error: null });

  const requestKey = `${rideId}#${reloadCount}`;

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        // The driver id is inside the ride, so the ride must come first;
        // the current user does not depend on it, so it loads in parallel.
        const [ride, currentUser] = await Promise.all([getRideById(rideId), getCurrentUser()]);
        const driver = await getUserById(ride.driverId);
        if (!ignore) setState({ key: requestKey, ride, driver, currentUser, error: null });
      } catch (error) {
        if (!ignore) {
          setState({ key: requestKey, ride: null, driver: null, currentUser: null, error: error.message });
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [rideId, requestKey]);

  const reload = useCallback(() => setReloadCount((n) => n + 1), []);
  const isCurrent = state.key === requestKey;

  return {
    ride: isCurrent ? state.ride : null,
    driver: isCurrent ? state.driver : null,
    currentUser: isCurrent ? state.currentUser : null,
    isLoading: !isCurrent,
    error: isCurrent ? state.error : null,
    reload,
  };
}
