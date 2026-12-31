import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, saveSettings } from '../../../services/mockStore';

export default function PaymentSettingsPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState(() => getDbSnapshot().settings.payment);

  return (
    <div className="page-shell" style={{ maxWidth: 640 }}>
      <h1 className="page-title" style={{ margin: 0 }}>Payment Settings</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveSettings('payment', form);
          showToast('Payment settings updated', 'success');
        }}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
      >
        <label className="filter-option"><input type="checkbox" checked={form.upiEnabled} onChange={(e) => setForm({ ...form, upiEnabled: e.target.checked })} /><span>Enable UPI Payments</span></label>
        <label className="filter-option"><input type="checkbox" checked={form.cardsEnabled} onChange={(e) => setForm({ ...form, cardsEnabled: e.target.checked })} /><span>Enable Credit / Debit Cards</span></label>
        <label className="filter-option"><input type="checkbox" checked={form.netBankingEnabled} onChange={(e) => setForm({ ...form, netBankingEnabled: e.target.checked })} /><span>Enable Net Banking</span></label>
        <label className="filter-option"><input type="checkbox" checked={form.codEnabled} onChange={(e) => setForm({ ...form, codEnabled: e.target.checked })} /><span>Enable Cash on Delivery (COD)</span></label>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save Payment Config</button>
      </form>
    </div>
  );
}
