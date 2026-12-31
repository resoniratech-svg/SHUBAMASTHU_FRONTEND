import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, upsertCoupon } from '../../../services/mockStore';

export default function CouponsPage() {
  const { showToast } = useToast();
  const [coupons, setCoupons] = useState(() => getDbSnapshot().coupons);
  const [form, setForm] = useState({ code: '', title: '', description: '', type: 'percentage', value: '15', minOrderAmount: '1499', expiresAt: '2027-06-30' });

  const handleAdd = (e) => {
    e.preventDefault();
    const updated = upsertCoupon({
      ...form,
      value: Number(form.value),
      minOrderAmount: Number(form.minOrderAmount),
    });
    setCoupons(updated);
    setForm({ code: '', title: '', description: '', type: 'percentage', value: '15', minOrderAmount: '1499', expiresAt: '2027-06-30' });
    showToast('Coupon saved', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Promotions</p>
        <h1 className="page-title" style={{ margin: 0 }}>Coupons Management</h1>
      </div>
      <div className="editorial-grid">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Code</th><th>Offer</th><th>Min Order</th><th>Expires</th></tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.code}>
                  <td><strong>{c.code}</strong></td>
                  <td>{c.type === 'percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`}</td>
                  <td>&#8377;{c.minOrderAmount}</td>
                  <td>{c.expiresAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form onSubmit={handleAdd} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Create Coupon</h2>
          <div className="form-grid-2">
            <div className="field"><label>Code</label><input className="input" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="SUMMER15" /></div>
            <div className="field"><label>Discount Type</label><select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="percentage">Percentage</option><option value="fixed">Fixed INR</option></select></div>
          </div>
          <div className="form-grid-2">
            <div className="field"><label>Value</label><input className="input" type="number" required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} /></div>
            <div className="field"><label>Min Order (&#8377;)</label><input className="input" type="number" required value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} /></div>
          </div>
          <div className="field"><label>Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Summer Linen Offer" /></div>
          <button type="submit" className="btn btn-primary">Save Coupon</button>
        </form>
      </div>
    </div>
  );
}
