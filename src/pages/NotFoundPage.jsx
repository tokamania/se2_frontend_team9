/** Fallback for unknown URLs. */
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <Link to="/search">Back to search</Link>
    </section>
  );
}
