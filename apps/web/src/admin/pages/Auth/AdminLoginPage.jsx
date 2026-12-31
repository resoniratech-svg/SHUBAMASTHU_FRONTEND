import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { loginAsDemoAdmin } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('admin@shubamasthu.in');
  const [password, setPassword] = useState('demo-admin-123');

  const handleSubmit = (e) => {
    e.preventDefault();
    loginAsDemoAdmin();
    showToast('Signed in to Admin Console (Demo Mode)', 'success');
    navigate(ROUTES.ADMIN.DASHBOARD);
  };

  return (
    <div className="card" style={{ padding: '1.75rem' }}>
      <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--color-primary)' }}>
        <ShieldCheck size={20} />
        <span className="page-eyebrow" style={{ color: 'var(--color-primary)' }}>
          Admin Portal
        </span>
      </div>
      <h1 className="page-title" style={{ fontSize: '1.55rem' }}>
        SHUBAMASTHU Console
      </h1>
      <p className="page-subtitle mb-4">
        Demo mode sign-in. In production, backend RBAC verifies admin privileges.
      </p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="field">
          <label htmlFor="adm-email">Admin Email</label>
          <input id="adm-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="adm-pwd">Password</label>
          <input id="adm-pwd" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary btn-block">
          Sign In to Dashboard
        </button>
      </form>
    </div>
  );
}
