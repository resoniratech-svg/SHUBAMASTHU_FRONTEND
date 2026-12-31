import { useState } from 'react';
import { formatCurrency, formatDateTime } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, updateRefundStatus } from '../../../services/mockStore';

export default function RefundsPage() {
  const { showToast } = useToast();
  const [refunds, setRefunds] = useState(() => getDbSnapshot().refunds || []);

  const update = (id, status) => {
    setRefunds(updateRefundStatus(id, status));
    showToast(`Refund marked ${status}`, 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Payments</p>
        <h1 className="page-title" style={{ margin: 0 }}>Refund Requests ({refunds.length})</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Refund ID</th><th>Order ID</th><th>Amount</th><th>Reason</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            {refunds.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.id}</strong></td>
                <td>{r.orderId}</td>
                <td>{formatCurrency(r.amount)}</td>
                <td>{r.reason}</td>
                <td><span className={`badge ${r.status === 'processed' ? 'badge-success' : r.status === 'rejected' ? 'badge-error' : 'badge-warning'}`}>{r.status}</span></td>
                <td className="text-xs text-muted">{formatDateTime(r.createdAt)}</td>
                <td>
                  {r.status === 'pending' ? (
                    <div className="flex gap-2">
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => update(r.id, 'processed')}>Approve</button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => update(r.id, 'rejected')}>Reject</button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted">Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
