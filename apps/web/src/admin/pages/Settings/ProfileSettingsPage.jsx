import { useState } from 'react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';

export default function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  return (
    <div className="page-shell" style={{ maxWidth: 560 }}>
      <h1 className="page-title" style={{ margin: 0 }}>Admin Profile Settings</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateProfile({ name });
          showToast('Admin profile updated', 'success');
        }}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
      >
        <div className="field"><label>Name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label>Email</label><input className="input" value={user?.email || ''} disabled /></div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save</button>
      </form>
    </div>
  );
}
