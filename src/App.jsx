/**
 * Root component. Kept thin on purpose: routing lives in src/router,
 * shared page chrome lives in src/components/Layout.jsx.
 */
import AppRouter from './router/AppRouter.jsx';

export default function App() {
  return <AppRouter />;
}
