import { Link, useParams } from 'react-router-dom';
import { formatCurrency, formatDateTime } from '@shubamasthu/utils';
import { getDbSnapshot, getDeliveryByOrderId } from '../../../services/mockStore';

export default function AdminOrderDetailsPage() {
  const { orderId } = useParams();
  const order = getDbSnapshot().orders.find((o) => o.id === orderId);
  const delivery = order ? getDeliveryByOrderId(order.id) : null;
  if (!order) return <div className="card"><p>Order not found.</p></div>;

  return (
    <div className="page-shell">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Order Detail</p>
          <h1 className="page-title" style={{ margin: 0 }}>{order.orderNumber}</h1>
        </div>
        <div className="flex gap-2">
          <Link to={`/admin/orders/${order.id}/process`} className="btn btn-primary btn-sm">Process / Dispatch</Link>
          <Link to={`/orders/${order.id}/track`} className="btn btn-outline btn-sm">Customer Tracking View</Link>
        </div>
      </div>

      <div className="bag-layout">
        <div className="card">
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Line Items</h2>
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between items-center gap-3" style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--color-border)' }}>
              <div>
                <strong>{item.name}</strong>
                <div className="text-xs text-muted">Qty {item.quantity} {item.size ? `· ${item.size}` : ''}</div>
              </div>
              <strong>{formatCurrency(item.lineTotal)}</strong>
            </div>
          ))}
          <h3 className="mt-4" style={{ fontSize: '0.95rem', marginBottom: '0.35rem' }}>Shipping Address</h3>
          <p className="text-sm text-muted" style={{ margin: 0 }}>
            {order.shippingAddress?.fullName}, {order.shippingAddress?.line1}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.postalCode}
          </p>
        </div>

        <aside className="summary-card">
          <div className="summary-row"><span>Status</span><span className="badge badge-gold">{order.status}</span></div>
          <div className="summary-row"><span>Placed</span><span className="text-xs">{formatDateTime(order.createdAt)}</span></div>
          <div className="summary-row"><span>Tracking #</span><strong>{delivery?.trackingNumber || 'Not assigned'}</strong></div>
          <div className="summary-total"><span>Total</span><span>{formatCurrency(order.total)}</span></div>
        </aside>
      </div>
    </div>
  );
}
