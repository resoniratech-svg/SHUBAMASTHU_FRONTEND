import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';
import { formatCurrency } from '@shubamasthu/utils';
import { getOrderById } from '../../../services/mockStore';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const order = getOrderById(orderId);

  return (
    <div className="container page-section" style={{ maxWidth: 680 }}>
      <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.75rem' }}>
        <div className="empty-state-icon" style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}>
          <CheckCircle2 size={32} />
        </div>
        <p className="page-eyebrow" style={{ color: 'var(--color-success)' }}>
          Demo Order Confirmed
        </p>
        <h1 className="page-title">Thank you for shopping with SHUBAMASTHU</h1>
        <p className="page-subtitle">
          Order Number: <strong>{order?.orderNumber || orderId}</strong>
        </p>
        {order ? (
          <div className="card mt-4" style={{ textAlign: 'left', background: 'var(--color-bg)' }}>
            <div className="summary-row">
              <span className="text-muted">Items</span>
              <strong>{order.items.reduce((s, i) => s + i.quantity, 0)}</strong>
            </div>
            <div className="summary-row">
              <span className="text-muted">Total Amount</span>
              <strong>{formatCurrency(order.total)}</strong>
            </div>
            <div className="summary-row" style={{ marginBottom: 0 }}>
              <span className="text-muted">Status</span>
              <span className="badge badge-success">{order.status}</span>
            </div>
          </div>
        ) : null}
        <div className="flex gap-3 justify-between flex-wrap mt-6" style={{ justifyContent: 'center' }}>
          <Link to={order ? `/orders/${order.id}/track` : '/orders'} className="btn btn-primary">
            <Package size={16} /> Track Order
          </Link>
          <Link to="/shop" className="btn btn-outline">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
