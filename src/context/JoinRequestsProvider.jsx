/**
 * Remembers the join requests the current user sent while using the app,
 * so a ride page still shows "Pending Approval" after navigating away and back.
 *
 * Why in the frontend: the Swagger offers no endpoint for a passenger to read
 * their own requests (GET /rides/{rideId}/join-requests is for the driver only).
 * Limitation: the list is in memory, so a full page reload (F5) clears it.
 */
import { useCallback, useMemo, useState } from 'react';
import { createJoinRequest } from '../api/joinRequests.js';
import { JoinRequestsContext } from './JoinRequestsContext.js';

export default function JoinRequestsProvider({ children }) {
  // rideId (string) → JoinRequest returned by the backend
  const [requestsByRide, setRequestsByRide] = useState({});

  /**
   * Sends a join request and remembers it.
   * @param {number|string} rideId
   * @returns {Promise<Object>} The created JoinRequest
   * @throws {ApiError} Passed on from the API so the page can show the message
   */
  const requestToJoin = useCallback(async (rideId) => {
    const request = await createJoinRequest(rideId);
    setRequestsByRide((prev) => ({ ...prev, [String(rideId)]: request }));
    return request;
  }, []);

  /**
   * @param {number|string} rideId
   * @returns {Object|undefined} The JoinRequest for that ride, if one was sent
   */
  const getRequest = useCallback((rideId) => requestsByRide[String(rideId)], [requestsByRide]);

  // useMemo: consumers re-render only when the requests actually change.
  const value = useMemo(() => ({ requestToJoin, getRequest }), [requestToJoin, getRequest]);

  return <JoinRequestsContext.Provider value={value}>{children}</JoinRequestsContext.Provider>;
}
