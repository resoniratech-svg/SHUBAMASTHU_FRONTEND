import { formatCurrency, formatDate } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function CancelledOrdersPage() {
  const cancelled = getDbSnapshot().orders.filter((o) => o.status === 'cancelled');
  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Orders</p>
        <h1 className="page-title" style={{ margin: 0 }}>Cancelled Orders ({cancelled.length})</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Order #</th><th>Customer</th><th>Reason</th><th>Total</th><th>Date</th></tr></thead>
          <tbody>
            {cancelled.length === 0 ? (
              <tr><td colSpan={5} className="text-muted">No cancelled orders yet.</td></tr>
            ) : (
              cancelled.map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.orderNumber}</strong></td>
                  <td>{o.shippingAddress?.fullName}</td>
                  <td>{o.cancelReason || 'Cancelled'}</td>
                  <td>{formatCurrency(o.total)}</td>
                  <td>{formatDate(o.updatedAt || o.createdAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
