import { useState } from 'react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import AccountShell from '../../components/AccountShell';

export default function ProfilePage() {
  const { user, updateProfile, loginAsDemoCustomer } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone });
    showToast('Profile updated (Demo session)', 'success');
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
              <input id="p-name" className="auth-rect-input" value={name || user.name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="p-email">Email</label>
              <input id="p-email" className="auth-rect-input" value={user.email} disabled />
            </div>
            <div className="field">
              <label htmlFor="p-phone">Phone</label>
              <input id="p-phone" className="auth-rect-input" value={phone || user.phone || ''} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <button type="submit" className="auth-continue-btn ready" style={{ maxWidth: 200 }}>
              SAVE CHANGES
            </button>
          </form>
        )}
      </div>
    </AccountShell>
  );
}
