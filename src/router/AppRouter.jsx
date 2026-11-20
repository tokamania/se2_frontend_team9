/**
 * Route definitions for UniRide AUTH.
 *
 * Screen ↔ mockup mapping (Usereq, ML1):
 *   /search              → M-4/M-6 search + M-2 results list   (S-2)
 *   /rides/:rideId       → M-4/M-5 ride details + join request  (S-2)
 *   /rides/new           → M-1/M-2/M-3 publish ride             (S-1)
 *   /rides/:rideId/rate  → M-7/M-8/M-9 rate the driver          (S-3)
 *
 * All pages render inside <Layout>, which provides the header and bottom nav.
 */
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import SearchRidesPage from '../pages/SearchRidesPage.jsx';
import RideDetailsPage from '../pages/RideDetailsPage.jsx';
import PublishRidePage from '../pages/PublishRidePage.jsx';
import RateRidePage from '../pages/RateRidePage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/search" replace />} />
        <Route path="search" element={<SearchRidesPage />} />
        {/* "new" must be declared as its own path so it is not read as a :rideId */}
        <Route path="rides/new" element={<PublishRidePage />} />
        <Route path="rides/:rideId" element={<RideDetailsPage />} />
        <Route path="rides/:rideId/rate" element={<RateRidePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
