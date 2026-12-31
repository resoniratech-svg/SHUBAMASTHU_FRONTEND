import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, saveSettings } from '../../../services/mockStore';

export default function ShippingSettingsPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState(() => getDbSnapshot().settings.shipping);

  return (
    <div className="page-shell" style={{ maxWidth: 640 }}>
      <h1 className="page-title" style={{ margin: 0 }}>Shipping Settings</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveSettings('shipping', {
            ...form,
            freeShippingThreshold: Number(form.freeShippingThreshold),
            flatShippingFee: Number(form.flatShippingFee),
          });
          showToast('Shipping settings saved', 'success');
        }}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
      >
        <div className="form-grid-2">
          <div className="field"><label>Free Shipping Threshold (&#8377;)</label><input type="number" className="input" value={form.freeShippingThreshold} onChange={(e) => setForm({ ...form, freeShippingThreshold: e.target.value })} /></div>
          <div className="field"><label>Flat Shipping Fee (&#8377;)</label><input type="number" className="input" value={form.flatShippingFee} onChange={(e) => setForm({ ...form, flatShippingFee: e.target.value })} /></div>
        </div>
        <div className="form-grid-2">
          <div className="field"><label>Metro ETA</label><input className="input" value={form.metroDeliveryDays} onChange={(e) => setForm({ ...form, metroDeliveryDays: e.target.value })} /></div>
          <div className="field"><label>Standard ETA</label><input className="input" value={form.standardDeliveryDays} onChange={(e) => setForm({ ...form, standardDeliveryDays: e.target.value })} /></div>
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save Shipping Rules</button>
      </form>
    </div>
  );
}
