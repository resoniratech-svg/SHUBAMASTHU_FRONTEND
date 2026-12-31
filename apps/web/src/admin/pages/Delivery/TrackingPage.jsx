import { useState } from 'react';
import { formatDateTime } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { addTrackingEvent, getDbSnapshot } from '../../../services/mockStore';

export default function TrackingPage() {
  const { showToast } = useToast();
  const [db, setDb] = useState(getDbSnapshot);
  const [form, setForm] = useState({
    orderId: db.orders[0]?.id || '',
    status: 'in_transit',
    location: 'Bengaluru Sorting Hub',
    message: 'Package scanned and departing hub',
  });

  const submit = (e) => {
    e.preventDefault();
    addTrackingEvent(form);
    setDb(getDbSnapshot());
    showToast('Tracking milestone added (synced to customer view)', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Delivery</p>
        <h1 className="page-title" style={{ margin: 0 }}>Dispatch &amp; Tracking Updates</h1>
      </div>
      <div className="editorial-grid">
        <form onSubmit={submit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Post Tracking Scan</h2>
          <div className="field">
            <label>Order</label>
            <select className="select" value={form.orderId} onChange={(e) => setForm({ ...form, orderId: e.target.value })}>
              {db.orders.map((o) => <option key={o.id} value={o.id}>{o.orderNumber} ({o.status})</option>)}
            </select>
          </div>
          <div className="field">
            <label>Tracking Status</label>
            <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="picked_up">Picked Up</option>
              <option value="in_transit">In Transit</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
          <div className="field"><label>Location</label><input className="input" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
          <div className="field"><label>Update Message</label><input className="input" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <button type="submit" className="btn btn-primary">Post Tracking Event</button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Active Shipments</h2>
          {(db.deliveries || []).map((d) => (
            <div key={d.id} className="card">
              <div className="flex justify-between items-center mb-2">
                <strong>{d.trackingNumber}</strong>
                <span className="badge badge-teal">{d.status.replace(/_/g, ' ')}</span>
              </div>
              <div className="text-xs text-muted mb-2">Order ID: {d.orderId}</div>
              {d.events?.[0] ? (
                <div className="text-xs">{d.events[0].message} &middot; {d.events[0].location} ({formatDateTime(d.events[0].timestamp)})</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
