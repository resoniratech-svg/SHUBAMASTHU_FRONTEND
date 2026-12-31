import { useState } from 'react';
import { formatDateTime } from '@shubamasthu/utils';
import { getDbSnapshot, markAllNotificationsRead, markNotificationRead } from '../../../services/mockStore';
import AccountShell from '../../components/AccountShell';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(() => getDbSnapshot().notifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AccountShell>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="myntra-subpage-title" style={{ margin: 0 }}>Notifications ({unreadCount} unread)</h2>
          {unreadCount > 0 ? (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setNotifications(markAllNotificationsRead())}
            >
              Mark All Read
            </button>
          ) : null}
        </div>
        {notifications.map((n) => (
          <div key={n.id} className="myntra-subpage-card" style={{ opacity: n.read ? 0.72 : 1, borderColor: n.read ? '#eaeaec' : 'var(--color-primary)' }}>
            <div className="flex justify-between items-center mb-2">
              <span className={`badge ${n.type === 'order' ? 'badge-teal' : 'badge-gold'}`}>{n.type}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">{formatDateTime(n.createdAt)}</span>
                {!n.read ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ minHeight: 26, padding: '0 0.5rem', fontSize: '0.72rem' }}
                    onClick={() => setNotifications(markNotificationRead(n.id))}
                  >
                    Mark read
                  </button>
                ) : null}
              </div>
            </div>
            <strong>{n.title}</strong>
            <p className="text-sm text-muted" style={{ margin: '0.25rem 0 0' }}>{n.message}</p>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}
