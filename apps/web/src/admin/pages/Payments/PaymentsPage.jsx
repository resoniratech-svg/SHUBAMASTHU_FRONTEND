import { Link } from 'react-router-dom';
import { formatCurrency, formatDateTime } from '@shubamasthu/utils';
import { ROUTES } from '../../../app/router/routePaths';
import { getDbSnapshot } from '../../../services/mockStore';

export default function PaymentsPage() {
  const payments = getDbSnapshot().payments;
  return (
    <div className="page-shell">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Finance</p>
          <h1 className="page-title" style={{ margin: 0 }}>Payments ({payments.length})</h1>
        </div>
        <Link to={ROUTES.ADMIN.REFUNDS} className="btn btn-outline btn-sm">Manage Refunds</Link>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Reference</th><th>Order ID</th><th>Method</th><th>Amount</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.transactionRef}</strong></td>
                <td>{p.orderId}</td>
                <td style={{ textTransform: 'uppercase' }}>{p.method}</td>
                <td><strong>{formatCurrency(p.amount)}</strong></td>
                <td><span className={`badge ${p.status === 'paid' ? 'badge-success' : p.status === 'refunded' ? 'badge-neutral' : 'badge-warning'}`}>{p.status}</span></td>
                <td className="text-muted">{formatDateTime(p.createdAt)}</td>
                <td><Link to={`/admin/payments/${p.id}`} className="btn btn-outline btn-sm">Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
