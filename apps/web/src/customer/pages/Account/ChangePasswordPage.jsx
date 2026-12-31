import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import AccountShell from '../../components/AccountShell';

export default function ChangePasswordPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.next.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }
    if (form.next !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setDone(true);
    setForm({ current: '', next: '', confirm: '' });
    showToast('Password updated (Demo mode)', 'success');
  };

  return (
    <AccountShell>
      <div className="myntra-subpage-card" style={{ maxWidth: 520 }}>
        <h2 className="myntra-subpage-title">Change Password</h2>
        <p className="page-subtitle mb-4" style={{ fontSize: 13 }}>
          Keep your SHUBAMASTHU account protected with a strong password.
        </p>
        {done ? <div className="badge badge-success mb-4" style={{ padding: '0.5rem 0.75rem' }}>Password updated successfully (Demo mode).</div> : null}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div className="field"><label htmlFor="cp-cur">Current Password</label><input id="cp-cur" type="password" className="auth-rect-input" required value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} /></div>
          <div className="field"><label htmlFor="cp-new">New Password</label><input id="cp-new" type="password" className="auth-rect-input" required value={form.next} onChange={(e) => setForm({ ...form, next: e.target.value })} /></div>
          <div className="field"><label htmlFor="cp-cfm">Confirm New Password</label><input id="cp-cfm" type="password" className="auth-rect-input" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} /></div>
          {error ? <span className="field-error">{error}</span> : null}
          <div className="flex gap-3">
            <button type="submit" className="auth-continue-btn ready" style={{ maxWidth: 190 }}>UPDATE PASSWORD</button>
            <Link to={ROUTES.ACCOUNT} className="btn btn-outline">Cancel</Link>
          </div>
        </form>
      </div>
    </AccountShell>
  );
}
