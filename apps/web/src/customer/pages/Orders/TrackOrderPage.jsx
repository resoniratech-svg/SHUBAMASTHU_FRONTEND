import { useParams } from 'react-router-dom';
import { formatDateTime } from '@shubamasthu/utils';
import { Truck } from 'lucide-react';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import EmptyState from '../../../components/feedback/EmptyState';
import { getDbSnapshot, getDeliveryByOrderId, getOrderById } from '../../../services/mockStore';

const STEPS = [
  { key: 'confirmed', label: 'Order Placed & Confirmed' },
  { key: 'processing', label: 'Processing & Quality Check' },
  { key: 'packed', label: 'Packed at SHUBAMASTHU Studio' },
  { key: 'shipped', label: 'Dispatched / In Transit' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export default function TrackOrderPage() {
  const { orderId } = useParams();
  const order = getOrderById(orderId);
  const delivery = order ? getDeliveryByOrderId(order.id) : null;
  const staff = delivery?.assignedStaffId
    ? getDbSnapshot().deliveryStaff.find((s) => s.id === delivery.assignedStaffId)
    : null;

  if (!order) {
    return (
      <div className="container page-section">
        <EmptyState title="Order not found" description="We could not find tracking info for this order." actionLabel="My Orders" actionTo="/orders" />
      </div>
    );
  }

  const currentIdx = Math.max(0, STEPS.findIndex((s) => s.key === order.status));

  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 820 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Orders', to: '/orders' }, { label: 'Track Order' }]} />
      <div className="card mt-3">
        <p className="page-eyebrow">Order &amp; Dispatch Tracking</p>
        <h1 className="page-title">{order.orderNumber}</h1>
        <p className="page-subtitle">
          Current Status: <strong>{order.status.replace(/_/g, ' ').toUpperCase()}</strong>
          {order.updatedAt ? ` · Updated ${formatDateTime(order.updatedAt)}` : ''}
        </p>

        {delivery ? (
          <div className="card mt-4" style={{ background: 'var(--color-bg)', display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
            <div className="trust-icon"><Truck size={20} /></div>
            <div>
              <div className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Tracking Number</div>
              <strong>{delivery.trackingNumber}</strong>
            </div>
            {staff ? (
              <div>
                <div className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Delivery Partner</div>
                <strong>{staff.name}</strong> <span className="text-xs text-muted">({staff.phone})</span>
              </div>
            ) : null}
            {delivery.estimatedDeliveryDate ? (
              <div>
                <div className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>ETA</div>
                <strong>{delivery.estimatedDeliveryDate}</strong>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="timeline mt-6">
          {STEPS.map((step, idx) => {
            const state = order.status === 'cancelled'
              ? ''
              : idx < currentIdx
                ? 'done'
                : idx === currentIdx
                  ? 'active'
                  : '';
            return (
              <div key={step.key} className={`timeline-item ${state}`}>
                <span className="timeline-dot" />
                <strong style={{ color: state ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                  {step.label}
                </strong>
                <div className="text-xs text-muted">
                  {order.status === 'cancelled'
                    ? 'Order cancelled'
                    : idx < currentIdx
                      ? 'Completed'
                      : idx === currentIdx
                        ? 'Current milestone'
                        : 'Pending'}
                </div>
              </div>
            );
          })}
        </div>

        {delivery?.events?.length ? (
          <div className="mt-6">
            <h2 style={{ fontSize: '1rem', margin: '0 0 0.75rem' }}>Dispatch Scan History</h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>Status</th><th>Update</th><th>Location</th><th>Time</th></tr></thead>
                <tbody>
                  {delivery.events.map((ev, idx) => (
                    <tr key={idx}>
                      <td><span className="badge badge-teal">{ev.status.replace(/_/g, ' ')}</span></td>
                      <td>{ev.message}</td>
                      <td>{ev.location}</td>
                      <td className="text-muted text-xs">{formatDateTime(ev.timestamp)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        <div className="demo-strip mt-4">
          <span>
            Live GPS map tracking is intentionally omitted until connected to real courier
            coordinates from <code>SHUBAMASTHU_BACKEND</code>.
          </span>
        </div>
      </div>
    </div>
  );
}
