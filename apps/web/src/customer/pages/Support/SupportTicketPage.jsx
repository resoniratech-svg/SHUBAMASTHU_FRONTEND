import { useState } from 'react';
import { formatDateTime } from '@shubamasthu/utils';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, submitSupportTicket } from '../../../services/mockStore';

export default function SupportTicketPage() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState(() => getDbSnapshot().tickets || []);
  const [form, setForm] = useState({ subject: '', category: 'Order', orderNumber: '', message: '' });

  const submit = (e) => {
    e.preventDefault();
    submitSupportTicket(form);
    setTickets(getDbSnapshot().tickets || []);
    setForm({ subject: '', category: 'Order', orderNumber: '', message: '' });
    showToast('Support ticket created', 'success');
  };

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Help', to: '/help' }, { label: 'Support Tickets' }]} />
      <h1 className="page-title mt-2 mb-4">Support Tickets</h1>
      <div className="editorial-grid">
        <form onSubmit={submit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Open a New Ticket</h2>
          <div className="form-grid-2">
            <div className="field"><label>Category</label><select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Order</option><option>Delivery</option><option>Return / Refund</option><option>Sizing</option><option>Payment</option></select></div>
            <div className="field"><label>Order # (optional)</label><input className="input" value={form.orderNumber} onChange={(e) => setForm({ ...form, orderNumber: e.target.value })} placeholder="SHB-2026-..." /></div>
          </div>
          <div className="field"><label>Subject</label><input className="input" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
          <div className="field"><label>Message</label><textarea className="textarea" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
          <button type="submit" className="btn btn-primary">Submit Ticket</button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Your Submitted Tickets ({tickets.length})</h2>
          {tickets.length === 0 ? (
            <div className="card"><p className="text-sm text-muted" style={{ margin: 0 }}>No tickets submitted yet.</p></div>
          ) : (
            tickets.map((t) => (
              <div key={t.id} className="card">
                <div className="flex justify-between items-center mb-2">
                  <strong>{t.id} &middot; {t.category}</strong>
                  <span className="badge badge-gold">{t.status}</span>
                </div>
                <div className="fw-600">{t.subject}</div>
                <p className="text-sm text-muted" style={{ margin: '0.25rem 0' }}>{t.message}</p>
                <span className="text-xs text-muted">{formatDateTime(t.createdAt)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
