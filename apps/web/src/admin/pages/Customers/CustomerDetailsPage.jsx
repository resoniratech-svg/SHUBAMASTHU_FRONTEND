import { useParams } from 'react-router-dom';
import { formatCurrency, formatDate } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function CustomerDetailsPage() {
  const { customerId } = useParams();
  const db = getDbSnapshot();
  const customer = db.users.find((u) => u.id === customerId);
  const orders = db.orders.filter((o) => o.userId === customerId);
  if (!customer) return <div className="card"><p>Customer not found.</p></div>;

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Customer</p>
        <h1 className="page-title" style={{ margin: 0 }}>{customer.name}</h1>
        <p className="page-subtitle">{customer.email} &middot; {customer.phone || 'No phone'}</p>
      </div>
      <div className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Order History ({orders.length})</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Order #</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.orderNumber}</strong></td>
                  <td>{formatDate(o.createdAt)}</td>
                  <td>{formatCurrency(o.total)}</td>
                  <td><span className="badge badge-gold">{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
