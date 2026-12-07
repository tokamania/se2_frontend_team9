export default {
  expose: {
    apiUrl:
      process.env.VITE_API_URL ||
      "https://uniride-auth-backend.onrender.com/api/v1",
  },
  e2e: {
    baseUrl: "http://localhost:5173",
    defaultCommandTimeout: 15000,
    requestTimeout: 65000,
    responseTimeout: 65000,
    pageLoadTimeout: 65000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};