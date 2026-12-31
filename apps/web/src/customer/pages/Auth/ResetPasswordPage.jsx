import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [form, setForm] = useState({ token: 'DEMO-RESET-2026', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 8) return setError('Password must be at least 8 characters.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setError('');
    showToast('Password reset complete (Demo mode)', 'success');
    navigate(ROUTES.AUTH.LOGIN);
  };

  return (
    <div className="myntra-login-body">
      <p className="page-eyebrow">Account Recovery</p>
      <h1 className="auth-login-heading" style={{ marginTop: 6 }}>
        <strong>Reset</strong> <span>Password</span>
      </h1>
      <form onSubmit={handleSubmit} className="auth-email-form">
        <div className="field"><label htmlFor="rp-tok">Reset Token</label><input id="rp-tok" className="auth-rect-input" required value={form.token} onChange={(e) => setForm({ ...form, token: e.target.value })} /></div>
        <div className="field"><label htmlFor="rp-pwd">New Password</label><input id="rp-pwd" type="password" className="auth-rect-input" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <div className="field"><label htmlFor="rp-cfm">Confirm Password</label><input id="rp-cfm" type="password" className="auth-rect-input" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} /></div>
        {error ? <span className="field-error">{error}</span> : null}
        <button type="submit" className="auth-continue-btn ready">RESET PASSWORD</button>
      </form>
      <p className="auth-help-text" style={{ textAlign: 'center' }}>
        <Link to={ROUTES.AUTH.LOGIN} className="auth-accent-link">&larr; Back to Login</Link>
      </p>
    </div>
  );
}
