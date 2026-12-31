import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { loginSchema } from '@shubamasthu/validation';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import { getDbSnapshot } from '../../../services/mockStore';

const PROMO_CODE = 'WELCOME10';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState('email'); // 'email' | 'otp' | 'name' | 'password'
  const [emailInput, setEmailInput] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const otpRefs = useRef([]);

  const [fullName, setFullName] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const redirectTo = location.state?.from || ROUTES.HOME;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (mode !== 'otp' || resendTimer <= 0) return undefined;
    const id = window.setInterval(() => {
      setResendTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, resendTimer]);

  const trimmedEmail = emailInput.trim().toLowerCase();
  const isEmailValid = EMAIL_REGEX.test(trimmedEmail);
  const canContinue = isEmailValid && agreed;
  const otpCode = otp.join('');
  const canVerifyOtp = /^\d{4}$/.test(otpCode);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      showToast(`Coupon ${PROMO_CODE} copied`, 'success');
    } catch {
      showToast(`Use code ${PROMO_CODE} at checkout`, 'info');
    }
  };

  const findCustomerByEmail = (email) =>
    getDbSnapshot().users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === 'customer',
    );

  const handleEmailContinue = (e) => {
    e.preventDefault();
    if (!isEmailValid) {
      setEmailError('Please enter a valid email address');
      return;
    }
    if (!agreed) {
      setEmailError('Please agree to the Terms of Use & Privacy Policy to continue');
      return;
    }
    setEmailError('');
    setOtp(['', '', '', '']);
    setOtpError('');
    setResendTimer(30);
    setMode('otp');
    window.setTimeout(() => otpRefs.current[0]?.focus(), 40);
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

  const finishEmailLogin = (displayName) => {
    const existing = findCustomerByEmail(trimmedEmail);
    if (existing) {
      login(existing);
      showToast(`Welcome back, ${existing.name.split(' ')[0]}!`, 'success');
    } else {
      const cleanName = displayName?.trim() || trimmedEmail.split('@')[0];
      login({
        id: `usr-${Date.now()}`,
        name: cleanName,
        email: trimmedEmail,
        phone: '',
        role: 'customer',
        isVerified: true,
      });
      showToast(`Welcome, ${cleanName}!`, 'success');
    }
    navigate(redirectTo, { replace: true });
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (!canVerifyOtp) {
      setOtpError('Enter the 4-digit OTP (demo: any 4 digits)');
      return;
    }
    const existing = findCustomerByEmail(trimmedEmail);
    if (existing) {
      finishEmailLogin(existing.name);
      return;
    }
    setFullName('');
    setMode('name');
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    finishEmailLogin(fullName);
  };

  const openPasswordMode = () => {
    if (trimmedEmail) {
      setValue('email', trimmedEmail);
    }
    setMode('password');
  };

  const onPasswordSubmit = (values) => {
    const matched = findCustomerByEmail(values.email);
    login(
      matched || {
        id: `usr-${Date.now()}`,
        name: values.email.split('@')[0],
        email: values.email.toLowerCase(),
        phone: '',
        role: 'customer',
        isVerified: true,
      },
    );
    showToast('Signed in (Demo session)', 'success');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="myntra-login-card">
      <div className="auth-promo-banner">
        <div className="auth-promo-copy">
          <div className="auth-promo-eyebrow">
            10%
            <br />
            OFF
          </div>
          <div className="auth-promo-sub">
            ON YOUR 1<sup>ST</sup> ORDER
            <br />+ EXCITING OFFERS*
          </div>
          <button
            type="button"
            className="auth-promo-ticket"
            onClick={handleCopyCode}
            title="Click to copy coupon code"
          >
            <span className="auth-promo-ticket-label">CODE</span>
            <span className="auth-promo-ticket-code">{PROMO_CODE}</span>
          </button>
        </div>

        <div className="auth-promo-visual" aria-hidden="true">
          <img src="/images/prod-women-saree.jpg" alt="" />
          <div className="auth-promo-badge">
            <small>UP TO</small>
            <strong>₹600</strong>
            <span>OFF</span>
          </div>
        </div>

        <span className="auth-promo-tnc">*T&amp;C Applied | Limited Time Offer</span>
      </div>

      <div className="myntra-login-body">
        {mode === 'email' ? (
          <>
            <h1 className="auth-login-heading">
              <strong>Login</strong> <span>or</span> <strong>Signup</strong>
            </h1>

            <form onSubmit={handleEmailContinue} noValidate>
              <div className={`auth-phone-field ${emailError ? 'has-error' : ''}`}>
                <div className="auth-phone-input-wrap">
                  {!emailInput ? (
                    <span className="auth-phone-placeholder" aria-hidden="true">
                      Email Address<span className="auth-required-star">*</span>
                    </span>
                  ) : null}
                  <input
                    id="login-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    aria-label="Email Address"
                    required
                  />
                </div>
              </div>

              {emailError ? <p className="auth-inline-error">{emailError}</p> : null}

              <label className="auth-terms-row">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (emailError) setEmailError('');
                  }}
                />
                <span>
                  By continuing, I agree to the{' '}
                  <Link to={ROUTES.POLICIES.TERMS} className="auth-accent-link">
                    Terms of Use
                  </Link>{' '}
                  &amp;{' '}
                  <Link to={ROUTES.POLICIES.PRIVACY} className="auth-accent-link">
                    Privacy Policy
                  </Link>{' '}
                  and I am above 18 years old.
                </span>
              </label>

              <button
                type="submit"
                className={`auth-continue-btn ${canContinue ? 'ready' : ''}`}
                aria-disabled={!canContinue}
              >
                CONTINUE
              </button>
            </form>

            <p className="auth-help-text">
              Have trouble logging in?{' '}
              <Link to={ROUTES.SUPPORT.HELP} className="auth-accent-link">
                Get help
              </Link>
            </p>

            <div className="auth-alt-row">
              <button
                type="button"
                className="auth-alt-link"
                onClick={openPasswordMode}
              >
                Login using password
              </button>
            </div>
          </>
        ) : null}

        {mode === 'otp' ? (
          <>
            <h1 className="auth-login-heading">
              <strong>Verify with OTP</strong>
            </h1>
            <p className="auth-otp-sub">
              Sent to <strong>{trimmedEmail}</strong>{' '}
              <button
                type="button"
                className="auth-inline-action"
                onClick={() => setMode('email')}
              >
                Edit
              </button>
            </p>

            <form onSubmit={handleOtpSubmit} noValidate>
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
                    aria-label={`OTP digit ${idx + 1}`}
                    className={`auth-otp-box ${otpError ? 'has-error' : ''}`}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  />
                ))}
              </div>

              <p className="auth-demo-hint">Demo mode: enter any 4 digits (e.g. 1234).</p>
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
                    onClick={() => {
                      setResendTimer(30);
                      showToast('OTP resent to your email (Demo mode)', 'info');
                    }}
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              <button
                type="submit"
                className={`auth-continue-btn ${canVerifyOtp ? 'ready' : ''}`}
              >
                VERIFY &amp; CONTINUE
              </button>
            </form>

            <div className="auth-alt-row">
              <button
                type="button"
                className="auth-alt-link"
                onClick={openPasswordMode}
              >
                Login using password instead
              </button>
            </div>
          </>
        ) : null}

        {mode === 'name' ? (
          <>
            <h1 className="auth-login-heading">
              <strong>Complete your profile</strong>
            </h1>
            <p className="auth-otp-sub">
              Verified <strong>{trimmedEmail}</strong>
            </p>

            <form onSubmit={handleNameSubmit}>
              <div className="auth-phone-field">
                <div className="auth-phone-input-wrap">
                  <input
                    id="login-name"
                    type="text"
                    placeholder="Full Name (e.g. Charan)"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-continue-btn ready"
                style={{ marginTop: 20 }}
              >
                CONTINUE TO SHOP
              </button>
            </form>

            <div className="auth-alt-row">
              <button
                type="button"
                className="auth-alt-link"
                onClick={() => finishEmailLogin('')}
              >
                Skip for now
              </button>
            </div>
          </>
        ) : null}

        {mode === 'password' ? (
          <>
            <h1 className="auth-login-heading">
              <strong>Login</strong> <span>with Password</span>
            </h1>

            <form onSubmit={handleSubmit(onPasswordSubmit)} className="auth-email-form">
              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="auth-rect-input"
                  placeholder="you@example.com"
                  {...register('email')}
                />
                {errors.email ? <span className="field-error">{errors.email.message}</span> : null}
              </div>

              <div className="field">
                <label htmlFor="password">Password</label>
                <div className="auth-pwd-wrap">
                  <input
                    id="password"
                    type={showPwd ? 'text' : 'password'}
                    className="auth-rect-input"
                    placeholder="Minimum 8 characters"
                    style={{ paddingRight: '2.5rem' }}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    className="auth-pwd-toggle"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password ? <span className="field-error">{errors.password.message}</span> : null}
              </div>

              <div className="flex justify-between items-center text-xs">
                <Link to={ROUTES.AUTH.FORGOT_PASSWORD} className="auth-accent-link">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="auth-continue-btn ready" disabled={isSubmitting}>
                LOGIN
              </button>
            </form>

            <div className="auth-alt-row" style={{ gap: '0.75rem' }}>
              <button
                type="button"
                className="auth-alt-link"
                onClick={() => setMode('email')}
              >
                &larr; Login with Email OTP
              </button>
              <Link to={ROUTES.AUTH.REGISTER} className="auth-accent-link" style={{ fontSize: 12 }}>
                Create account
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
