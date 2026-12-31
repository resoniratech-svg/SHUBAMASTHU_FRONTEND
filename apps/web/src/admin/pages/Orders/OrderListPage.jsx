import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency, formatDate } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import { getDbSnapshot, updateOrderStatus } from '../../../services/mockStore';

const STATUS_OPTIONS = ['confirmed', 'processing', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];

export default function OrderListPage() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(() => getDbSnapshot().orders);

  const handleStatusChange = (orderId, nextStatus) => {
    updateOrderStatus(orderId, nextStatus);
    setOrders(getDbSnapshot().orders);
    showToast(`Order status updated to ${nextStatus.replace(/_/g, ' ')}`, 'success');
  };

  return (
    <div className="page-shell">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Operations</p>
          <h1 className="page-title" style={{ margin: 0 }}>Orders ({orders.length})</h1>
          <p className="page-subtitle">Status updates immediately sync to the customer tracking page.</p>
        </div>
        <Link to={ROUTES.ADMIN.CANCELLED_ORDERS} className="btn btn-outline btn-sm">Cancelled Orders</Link>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Update Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td><strong>{o.orderNumber}</strong></td>
                <td>{formatDate(o.createdAt)}</td>
                <td>{o.shippingAddress?.fullName || 'Customer'}</td>
                <td><strong>{formatCurrency(o.total)}</strong></td>
                <td>
                  <select
                    className="select"
                    value={o.status}
                    style={{ minHeight: 34, width: 148 }}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    aria-label={`Order status for ${o.orderNumber}`}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <div className="flex gap-2">
                    <Link to={`/admin/orders/${o.id}`} className="btn btn-outline btn-sm">Details</Link>
                    <Link to={`/admin/orders/${o.id}/process`} className="btn btn-primary btn-sm">Dispatch</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
