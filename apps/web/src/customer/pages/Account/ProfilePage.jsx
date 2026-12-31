import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import AccountShell from '../../components/AccountShell';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export default function ProfilePage() {
  const { user, updateProfile, loginAsDemoCustomer } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const [otpStep, setOtpStep] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const otpRefs = useRef([]);

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
    setOtpStep(false);
    setPendingEmail('');
    setGeneratedOtp('');
    setOtp(['', '', '', '']);
    setOtpError('');
    setResendTimer(0);
  }, [user]);

  useEffect(() => {
    if (!otpStep || resendTimer <= 0) return undefined;
    const id = window.setInterval(() => {
      setResendTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [otpStep, resendTimer]);

  const currentEmail = (user?.email || '').trim().toLowerCase();
  const trimmedEmail = email.trim().toLowerCase();
  const isEmailChanged = Boolean(user) && trimmedEmail !== currentEmail;
  const otpCode = otp.join('');
  const canVerifyOtp = /^\d{4}$/.test(otpCode);

  const startEmailOtpFlow = (targetEmail) => {
    const code = generateOtp();
    setPendingEmail(targetEmail);
    setGeneratedOtp(code);
    setOtp(['', '', '', '']);
    setOtpError('');
    setResendTimer(30);
    setOtpStep(true);
    showToast(`Verification OTP sent to ${targetEmail} (Demo mode)`, 'info');
    window.setTimeout(() => otpRefs.current[0]?.focus(), 40);
  };

  const cancelEmailOtpFlow = (restoreEmail = false) => {
    setOtpStep(false);
    setPendingEmail('');
    setGeneratedOtp('');
    setOtp(['', '', '', '']);
    setOtpError('');
    setResendTimer(0);
    if (restoreEmail) {
      setEmail(user?.email || '');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      showToast('Please enter your full name', 'error');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (isEmailChanged) {
      startEmailOtpFlow(trimmedEmail);
      return;
    }

    updateProfile({ name: trimmedName, phone: trimmedPhone });
    showToast('Profile updated successfully', 'success');
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setOtpError('');
    if (digit && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', ''];
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setOtp(next);
    setOtpError('');
    const focusIdx = Math.min(pasted.length, 3);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = () => {
    if (!canVerifyOtp) {
      setOtpError('Please enter the 4-digit OTP.');
      return;
    }
    if (otpCode !== generatedOtp) {
      setOtpError('Invalid OTP. Please try again.');
      return;
    }

    const trimmedName = name.trim() || user.name;
    const trimmedPhone = phone.trim();
    updateProfile({ name: trimmedName, email: pendingEmail, phone: trimmedPhone });
    cancelEmailOtpFlow(false);
    showToast('Email verified and profile updated!', 'success');
  };

  const handleResendOtp = () => {
    const code = generateOtp();
    setGeneratedOtp(code);
    setOtp(['', '', '', '']);
    setOtpError('');
    setResendTimer(30);
    showToast(`New OTP sent to ${pendingEmail} (Demo mode)`, 'info');
    window.setTimeout(() => otpRefs.current[0]?.focus(), 40);
  };

  return (
    <AccountShell>
      <div className="myntra-subpage-card">
        <h2 className="myntra-subpage-title">Profile Details</h2>
        {!user ? (
          <div>
            <p className="page-subtitle mb-4">Sign in to edit your profile details.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={loginAsDemoCustomer}>
              Sign in as Demo Customer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 460 }}>
            <div className="field">
              <label htmlFor="p-name">Full Name</label>
              <input
                id="p-name"
                className="auth-rect-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="p-email">Email</label>
              <input
                id="p-email"
                type="email"
                className="auth-rect-input"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (otpStep) cancelEmailOtpFlow(false);
                }}
                required
              />
              {isEmailChanged && !otpStep ? (
                <p className="auth-demo-hint" style={{ marginTop: 6 }}>
                  An OTP will be sent to verify the new email before saving the change.
                </p>
              ) : null}
            </div>

            {otpStep ? (
              <div className="profile-otp-panel">
                <p className="profile-otp-title">Verify your new email</p>
                <p className="auth-otp-sub">
                  Enter the 4-digit OTP sent to <strong>{pendingEmail}</strong>. Your email will
                  only update after verification.
                </p>

                <div className="auth-otp-grid" onPaste={handleOtpPaste}>
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      aria-label={`Email verification OTP digit ${idx + 1}`}
                      className={`auth-otp-box ${otpError ? 'has-error' : ''}`}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      onKeyDownCapture={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleVerifyOtp();
                        }
                      }}
                    />
                  ))}
                </div>

                <p className="auth-demo-hint">
                  Demo mode (no email server connected): your OTP is{' '}
                  <strong style={{ color: '#282c3f', letterSpacing: '0.12em' }}>
                    {generatedOtp}
                  </strong>
                </p>
                {otpError ? <p className="auth-inline-error">{otpError}</p> : null}

                <div className="auth-resend-row">
                  {resendTimer > 0 ? (
                    <span>
                      Resend OTP in <strong>00:{String(resendTimer).padStart(2, '0')}</strong>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="auth-inline-action"
                      onClick={handleResendOtp}
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                <div className="profile-otp-actions">
                  <button
                    type="button"
                    className={`auth-continue-btn ${canVerifyOtp ? 'ready' : ''}`}
                    style={{ width: 'auto', padding: '0 22px' }}
                    onClick={handleVerifyOtp}
                  >
                    VERIFY &amp; UPDATE EMAIL
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ height: 42, borderRadius: 0, padding: '0 18px' }}
                    onClick={() => cancelEmailOtpFlow(true)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}

            <div className="field">
              <label htmlFor="p-phone">Phone</label>
              <input
                id="p-phone"
                type="tel"
                className="auth-rect-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {!otpStep ? (
              <button type="submit" className="auth-continue-btn ready" style={{ maxWidth: 220 }}>
                {isEmailChanged ? 'SEND OTP TO VERIFY' : 'SAVE CHANGES'}
              </button>
            ) : null}
          </form>
        )}
      </div>
    </AccountShell>
  );
}
