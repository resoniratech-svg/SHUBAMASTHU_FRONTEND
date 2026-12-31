import { useState } from 'react';
import { formatDateTime } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { broadcastNotification, getDbSnapshot } from '../../../services/mockStore';

export default function NotificationsManagementPage() {
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState(() => getDbSnapshot().notifications);
  const [form, setForm] = useState({ title: '', message: '', type: 'promo' });

  const send = (e) => {
    e.preventDefault();
    setNotifications(broadcastNotification(form));
    setForm({ title: '', message: '', type: 'promo' });
    showToast('Notification broadcasted to customer inbox', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Communications</p>
        <h1 className="page-title" style={{ margin: 0 }}>Notifications</h1>
      </div>
      <div className="editorial-grid">
        <form onSubmit={send} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Broadcast Notification</h2>
          <div className="field"><label>Type</label><select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="promo">Promotion</option><option value="order">Order Update</option></select></div>
          <div className="field"><label>Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="field"><label>Message</label><textarea className="textarea" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <button type="submit" className="btn btn-primary">Send Broadcast</button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notifications.map((n) => (
            <div key={n.id} className="card">
              <div className="flex justify-between mb-1"><strong>{n.title}</strong><span className="text-xs text-muted">{formatDateTime(n.createdAt)}</span></div>
              <p className="text-sm text-muted" style={{ margin: 0 }}>{n.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
