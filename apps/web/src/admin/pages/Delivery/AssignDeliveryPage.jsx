import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { assignDelivery, getDbSnapshot } from '../../../services/mockStore';

export default function AssignDeliveryPage() {
  const { showToast } = useToast();
  const [db, setDb] = useState(getDbSnapshot);
  const [form, setForm] = useState({
    orderId: db.orders[0]?.id || '',
    staffId: db.deliveryStaff[0]?.id || '',
    trackingNumber: '',
    estimatedDeliveryDate: '2027-01-04',
  });

  const submit = (e) => {
    e.preventDefault();
    assignDelivery(form);
    setDb(getDbSnapshot());
    showToast('Delivery partner assigned & tracking created', 'success');
  };

  return (
    <div className="page-shell" style={{ maxWidth: 680 }}>
      <div>
        <p className="page-eyebrow">Delivery &amp; Dispatch</p>
        <h1 className="page-title" style={{ margin: 0 }}>Assign Delivery Partner</h1>
      </div>
      <form onSubmit={submit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="field">
          <label>Order</label>
          <select className="select" value={form.orderId} onChange={(e) => setForm({ ...form, orderId: e.target.value })}>
            {db.orders.map((o) => <option key={o.id} value={o.id}>{o.orderNumber} &mdash; {o.status}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Delivery Partner</label>
          <select className="select" value={form.staffId} onChange={(e) => setForm({ ...form, staffId: e.target.value })}>
            {db.deliveryStaff.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.isAvailable ? 'Available' : 'On Route'})</option>)}
          </select>
        </div>
        <div className="form-grid-2">
          <div className="field"><label>Tracking # (auto if blank)</label><input className="input" value={form.trackingNumber} onChange={(e) => setForm({ ...form, trackingNumber: e.target.value })} placeholder="SHBTRK..." /></div>
          <div className="field"><label>ETA</label><input type="date" className="input" value={form.estimatedDeliveryDate} onChange={(e) => setForm({ ...form, estimatedDeliveryDate: e.target.value })} /></div>
        </div>
        <button type="submit" className="btn btn-primary">Assign &amp; Dispatch</button>
      </form>
    </div>
  );
}
