import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function AdminForgotPasswordPage() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('admin@shubamasthu.in');
  const [sent, setSent] = useState(false);

  return (
    <div className="card" style={{ padding: '1.75rem' }}>
      <p className="page-eyebrow">Admin Recovery</p>
      <h1 className="page-title" style={{ fontSize: '1.5rem' }}>Reset Admin Password</h1>
      {sent ? (
        <div className="badge badge-success" style={{ padding: '0.6rem 0.85rem' }}>
          Recovery link dispatched to {email} (Demo mode).
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            showToast('Admin reset link sent (Demo mode)', 'success');
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}
        >
          <div className="field"><label>Admin Email</label><input type="email" className="input" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary btn-block">Send Recovery Link</button>
        </form>
      )}
      <p className="text-sm mt-4" style={{ textAlign: 'center', marginBottom: 0 }}>
        <Link to={ROUTES.ADMIN.LOGIN} className="text-primary fw-700">&larr; Back to Admin Login</Link>
      </p>
    </div>
  );
}
