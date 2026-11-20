/**
 * Bottom navigation bar. NavLink adds the "active" class to the link
 * that matches the current URL, which index.css uses for highlighting.
 */
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/search', label: 'Search' },
  { to: '/rides/new', label: 'Publish Ride' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ to, label }) => (
        <NavLink key={to} to={to} className="bottom-nav-link">
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
