import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { addDeliveryStaff, getDbSnapshot, toggleStaffAvailability } from '../../../services/mockStore';

export default function DeliveryStaffPage() {
  const { showToast } = useToast();
  const [staff, setStaff] = useState(() => getDbSnapshot().deliveryStaff);
  const [form, setForm] = useState({ name: '', phone: '', vehicleNumber: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    setStaff(addDeliveryStaff(form));
    setForm({ name: '', phone: '', vehicleNumber: '' });
    showToast('Delivery partner added', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Delivery</p>
        <h1 className="page-title" style={{ margin: 0 }}>Delivery Staff ({staff.length})</h1>
      </div>
      <div className="editorial-grid">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Phone</th><th>Vehicle</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.phone}</td>
                  <td>{s.vehicleNumber || '—'}</td>
                  <td><span className={`badge ${s.isAvailable ? 'badge-success' : 'badge-warning'}`}>{s.isAvailable ? 'Available' : 'On Route'}</span></td>
                  <td>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setStaff(toggleStaffAvailability(s.id))}>
                      Toggle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form onSubmit={handleAdd} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Add Delivery Partner</h2>
          <div className="field"><label>Name</label><input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="field"><label>Phone</label><input className="input" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="field"><label>Vehicle Number</label><input className="input" required value={form.vehicleNumber} onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })} placeholder="KA-01-AB-1234" /></div>
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Add Partner</button>
        </form>
      </div>
    </div>
  );
}
