/**
 * Root component. Kept thin on purpose: routing lives in src/router,
 * shared page chrome lives in src/components/Layout.jsx.
 * App-wide state providers wrap the router so every page can use them.
 */
import JoinRequestsProvider from './context/JoinRequestsProvider.jsx';
import AppRouter from './router/AppRouter.jsx';

export default function App() {
  return (
    <JoinRequestsProvider>
      <AppRouter />
    </JoinRequestsProvider>
  );
}
