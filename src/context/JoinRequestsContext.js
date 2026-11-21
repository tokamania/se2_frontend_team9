/**
 * Context object for the join requests the current user has sent.
 * Kept in its own file so the Provider file exports only a component
 * (required for Vite's fast refresh / eslint react-refresh rule).
 */
import { createContext } from 'react';

export const JoinRequestsContext = createContext(null);
