/**
 * TEMPORARY mock data – delete in F3 together with mockUtils.js.
 *
 * Shapes follow docs/swagger.json of the backend (Ride, PublicUser, ...)
 * and the values mirror backend models/mockData.js, so the screens look
 * the same before and after switching to the real API.
 */

/** @type {Array<Object>} Ride objects (Swagger: Ride) */
export const rides = [
  {
    rideId: 101,
    driverId: 1,
    route: {
      startLocation: 'Kamara',
      endLocation: 'AUTH Campus',
      distanceKm: 4.2,
      estimatedDuration: 15,
      waypoints: [
        { stopName: 'Kamara Arch', stopIndex: 0 },
        { stopName: 'Sintrivani', stopIndex: 1 },
      ],
    },
    car: { model: 'Toyota Yaris', color: 'Silver', licensePlate: 'NKA-4521', capacity: 4 },
    departureDateTime: '2026-11-25T08:30:00.000Z',
    availableSeats: 2,
    costPerPassenger: 1.5,
    womenOnly: false,
    smokingAllowed: false,
    petsAllowed: true,
    status: 'SCHEDULED',
  },
  {
    rideId: 102,
    driverId: 2,
    route: {
      startLocation: 'Thermi',
      endLocation: 'AUTH Campus',
      distanceKm: 13.5,
      estimatedDuration: 25,
      waypoints: [
        { stopName: 'Thermi Central Square', stopIndex: 0 },
        { stopName: 'Kalamaria', stopIndex: 1 },
      ],
    },
    car: { model: 'Peugeot 208', color: 'White', licensePlate: 'NKB-8890', capacity: 4 },
    departureDateTime: '2026-11-25T10:30:00.000Z',
    availableSeats: 3,
    costPerPassenger: 2.2,
    womenOnly: true,
    smokingAllowed: false,
    petsAllowed: false,
    status: 'SCHEDULED',
  },
  {
    rideId: 103,
    driverId: 1,
    route: {
      startLocation: 'Nea Krini',
      endLocation: 'AUTH Campus',
      distanceKm: 9.8,
      estimatedDuration: 22,
      waypoints: [],
    },
    car: { model: 'Toyota Yaris', color: 'Silver', licensePlate: 'NKA-4521', capacity: 4 },
    departureDateTime: '2026-11-15T09:00:00.000Z',
    availableSeats: 2,
    costPerPassenger: 1.8,
    womenOnly: false,
    smokingAllowed: false,
    petsAllowed: false,
    status: 'COMPLETED',
  },
];

/** @type {Array<Object>} Public user profiles (Swagger: PublicUser) */
export const users = [
  { userId: 1, fullName: 'Georgios Papadopoulos', averageRating: 4.8, isVerified: true, contactRevealed: false, phone: null, email: null },
  { userId: 2, fullName: 'Maria Papadaki', averageRating: 4.9, isVerified: true, contactRevealed: false, phone: null, email: null },
  { userId: 3, fullName: 'Nikos Karagiannis', averageRating: 4.6, isVerified: true, contactRevealed: false, phone: null, email: null },
  { userId: 4, fullName: 'Elena Dimitriou', averageRating: 5.0, isVerified: true, contactRevealed: false, phone: null, email: null },
];

/**
 * Who "I" am. The backend reads the x-user-id header and falls back to user 1
 * (middleware/auth.js). VITE_DEV_USER_ID picks the user for both mock and real API.
 */
export const CURRENT_USER_ID = Number(import.meta.env.VITE_DEV_USER_ID) || 1;

/** Same list as backend config/constants.js BANNED_WORDS (story S-3, mockup M-8). */
export const BANNED_WORDS = ['spam', 'scam', 'idiot', 'stupid', 'hate', 'trash'];
