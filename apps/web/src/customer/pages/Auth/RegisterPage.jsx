import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@shubamasthu/validation';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(registerSchema) });

  const onSubmit = (values) => {
    login({
      id: `usr-${Date.now()}`,
      name: values.name,
      email: values.email,
      phone: values.phone,
      role: 'customer',
      isVerified: false,
    });
    showToast('Account created (Demo session)', 'success');
    navigate(ROUTES.ACCOUNT);
  };

  return (
    <div className="myntra-login-body">
      <p className="page-eyebrow">Join SHUBAMASTHU</p>
      <h1 className="auth-login-heading" style={{ marginTop: 6 }}>
        <strong>Create</strong> <span>your account</span>
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-email-form">
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input id="name" className="auth-rect-input" {...register('name')} />
          {errors.name ? <span className="field-error">{errors.name.message}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" className="auth-rect-input" {...register('email')} />
          {errors.email ? <span className="field-error">{errors.email.message}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="phone">Mobile Number (optional)</label>
          <input id="phone" className="auth-rect-input" {...register('phone')} />
          {errors.phone ? <span className="field-error">{errors.phone.message}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" className="auth-rect-input" {...register('password')} />
          {errors.password ? <span className="field-error">{errors.password.message}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input id="confirmPassword" type="password" className="auth-rect-input" {...register('confirmPassword')} />
          {errors.confirmPassword ? <span className="field-error">{errors.confirmPassword.message}</span> : null}
        </div>
        <button type="submit" className="auth-continue-btn ready" style={{ marginTop: 4 }}>
          CREATE ACCOUNT
        </button>
      </form>
      <p className="auth-help-text" style={{ textAlign: 'center' }}>
        Already have an account?{' '}
        <Link to={ROUTES.AUTH.LOGIN} className="auth-accent-link">
          Login / Signup
        </Link>
      </p>
    </div>
  );
}
