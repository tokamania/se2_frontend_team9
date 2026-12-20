// Cypress configuration for the UniRide AUTH end-to-end tests (cypress/e2e/).
// The tests run against the local Vite dev server; the backend API URL comes
// from VITE_API_URL (set in CI), with the deployed Render backend as fallback.
export default {
  expose: {
    apiUrl:
      process.env.VITE_API_URL ||
      "https://uniride-auth-backend.onrender.com/api/v1",
  },
  e2e: {
    baseUrl: "http://localhost:5173",
    // Long timeouts: the free Render backend may need time to wake up.
    defaultCommandTimeout: 15000,
    requestTimeout: 65000,
    responseTimeout: 65000,
    pageLoadTimeout: 65000,
  },
};
