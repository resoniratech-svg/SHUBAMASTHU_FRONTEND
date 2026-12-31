import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, saveSettings } from '../../../services/mockStore';

export default function StoreSettingsPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState(() => getDbSnapshot().settings.store);

  const save = (e) => {
    e.preventDefault();
    saveSettings('store', form);
    showToast('Store settings saved', 'success');
  };

  return (
    <div className="page-shell" style={{ maxWidth: 680 }}>
      <h1 className="page-title" style={{ margin: 0 }}>Store Settings</h1>
      <form onSubmit={save} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="field"><label>Store Name</label><input className="input" value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} /></div>
        <div className="form-grid-2">
          <div className="field"><label>Support Email</label><input className="input" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} /></div>
          <div className="field"><label>Support Phone</label><input className="input" value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} /></div>
        </div>
        <div className="form-grid-2">
          <div className="field"><label>Currency</label><input className="input" value={form.currency} disabled /></div>
          <div className="field"><label>GSTIN</label><input className="input" value={form.gstin} onChange={(e) => setForm({ ...form, gstin: e.target.value })} /></div>
        </div>
        <div className="field"><label>Registered Address</label><textarea className="textarea" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save Settings</button>
      </form>
    </div>
  );
}
