import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function ForgotPasswordPage() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Password reset link dispatched (Demo mode)', 'success');
  };

  return (
    <div className="myntra-login-body">
      <p className="page-eyebrow">Account Recovery</p>
      <h1 className="auth-login-heading" style={{ marginTop: 6 }}>
        <strong>Forgot</strong> <span>Password</span>
      </h1>
      <p className="page-subtitle mb-4" style={{ fontSize: 13 }}>
        Enter your registered email to receive a password reset link.
      </p>
      {sent ? (
        <div style={{ padding: '1rem', background: 'var(--color-success-bg)', border: '1px solid var(--color-success)' }}>
          <strong className="text-success">Reset link sent (Demo)</strong>
          <p className="text-sm text-muted mt-2" style={{ marginBottom: '0.75rem' }}>
            In production, check <strong>{email}</strong> for a secure link.
          </p>
          <Link to={ROUTES.AUTH.RESET_PASSWORD} className="btn btn-primary btn-sm">Continue to Reset Password</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="auth-email-form">
          <div className="field">
            <label htmlFor="fp-email">Email Address</label>
            <input id="fp-email" type="email" className="auth-rect-input" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <button type="submit" className="auth-continue-btn ready">SEND RESET LINK</button>
        </form>
      )}
      <p className="auth-help-text" style={{ textAlign: 'center' }}>
        <Link to={ROUTES.AUTH.LOGIN} className="auth-accent-link">&larr; Back to Login</Link>
      </p>
    </div>
  );
}
