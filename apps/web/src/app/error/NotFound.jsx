import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="auth-shell">
      <div className="card auth-card">
        <p className="page-eyebrow">404</p>
        <h1 className="page-title">Page not found</h1>
        <p className="page-subtitle">The page you requested does not exist or has moved.</p>
        <div style={{ marginTop: '1rem' }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
