import { Link, Route, Routes } from 'react-router-dom';
import AppShell from './layout/AppShell.jsx';
import { ForumProvider } from './features/forum/store/ForumContext.jsx';
import { routes } from './shared/integration.js';

function NotFound() {
  return (
    <div className="page"><div className="panel empty">
      <h1 className="empty__h">Page not found</h1>
      <Link className="btn btn--primary" to="/">Back to discussions</Link>
    </div></div>
  );
}

/** Router lives in main.jsx so tests can supply a MemoryRouter. */
export default function App() {
  return (
    <ForumProvider>
      <Routes>
        <Route element={<AppShell />}>
          {routes.map((r, i) => <Route key={r.path ?? `index-${i}`} {...r} />)}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ForumProvider>
  );
}
