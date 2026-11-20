/**
 * Shared page frame from the mockups: app header on top, current page
 * in the middle (<Outlet />), bottom navigation at the bottom.
 */
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav.jsx';

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-logo">UniRide</span>
        <span className="app-logo-sub">AUTH</span>
      </header>

      <main className="app-content">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
