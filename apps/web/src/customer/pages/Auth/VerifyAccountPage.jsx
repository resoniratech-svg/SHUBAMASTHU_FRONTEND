import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function VerifyAccountPage() {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const { showToast } = useToast();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit verification code (demo: any 6 digits).');
      return;
    }
    setError('');
    updateProfile({ isVerified: true });
    showToast('Account verified (Demo mode)', 'success');
    navigate(ROUTES.ACCOUNT);
  };

  return (
    <div className="myntra-login-body">
      <p className="page-eyebrow">Verification</p>
      <h1 className="auth-login-heading" style={{ marginTop: 6 }}>
        <strong>Verify</strong> <span>Your Account</span>
      </h1>
      <p className="page-subtitle mb-4" style={{ fontSize: 13 }}>
        Enter the 6-digit OTP sent to your email/mobile. (Demo mode accepts any 6 digits.)
      </p>
      <form onSubmit={handleSubmit} className="auth-email-form">
        <div className="field">
          <label htmlFor="otp">6-Digit OTP</label>
          <input id="otp" inputMode="numeric" maxLength={6} className="auth-rect-input" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="123456" />
          {error ? <span className="field-error">{error}</span> : null}
        </div>
        <button type="submit" className="auth-continue-btn ready">VERIFY ACCOUNT</button>
      </form>
      <p className="auth-help-text" style={{ textAlign: 'center' }}>
        <Link to={ROUTES.ACCOUNT} className="auth-accent-link">Skip for now</Link>
      </p>
    </div>
  );
}
