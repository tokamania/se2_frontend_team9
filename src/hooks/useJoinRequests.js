/**
 * Access to the current user's join requests (see context/JoinRequestsProvider.jsx).
 *
 * @returns {{
 *   requestToJoin: (rideId: number|string) => Promise<Object>,
 *   getRequest: (rideId: number|string) => Object|undefined
 * }}
 */
import { useContext } from 'react';
import { JoinRequestsContext } from '../context/JoinRequestsContext.js';

export default function useJoinRequests() {
  const context = useContext(JoinRequestsContext);
  if (!context) {
    throw new Error('useJoinRequests must be used inside <JoinRequestsProvider>');
  }
  return context;
}
