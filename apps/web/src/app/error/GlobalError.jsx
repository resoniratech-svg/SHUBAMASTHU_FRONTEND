export default function GlobalError({ error, onRetry }) {
  return (
    <main className="auth-shell">
      <div className="card auth-card">
        <p className="page-eyebrow">Error</p>
        <h1 className="page-title">Something went wrong</h1>
        <p className="page-subtitle">
          {error?.message || 'An unexpected error occurred. Please try again.'}
        </p>
        <div style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-primary" onClick={onRetry || (() => window.location.reload())}>
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
