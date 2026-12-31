import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import { assignDelivery, getDbSnapshot, updateOrderStatus } from '../../../services/mockStore';

export default function ProcessOrderPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const db = getDbSnapshot();
  const order = db.orders.find((o) => o.id === orderId);
  const [status, setStatus] = useState(order?.status || 'packed');
  const [staffId, setStaffId] = useState(db.deliveryStaff[0]?.id || '');
  const [trackingNumber, setTrackingNumber] = useState(`SHBTRK${String(orderId).replace(/\D/g, '').slice(-4) || '9901'}IN`);
  const [eta, setEta] = useState('2027-01-03');

  if (!order) return <div className="card"><p>Order not found.</p></div>;

  const handleDispatch = (e) => {
    e.preventDefault();
    updateOrderStatus(order.id, status);
    if (staffId) {
      assignDelivery({ orderId: order.id, staffId, trackingNumber, estimatedDeliveryDate: eta });
    }
    showToast(`Order ${order.orderNumber} processed & dispatched`, 'success');
    navigate(ROUTES.ADMIN.ORDERS);
  };

  return (
    <div className="page-shell" style={{ maxWidth: 680 }}>
      <div>
        <p className="page-eyebrow">Fulfilment &amp; Dispatch</p>
        <h1 className="page-title" style={{ margin: 0 }}>Process {order.orderNumber}</h1>
      </div>
      <form onSubmit={handleDispatch} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div className="field">
          <label>Order Status</label>
          <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="packed">Packed</option>
            <option value="shipped">Shipped / Dispatched</option>
            <option value="out_for_delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
        <div className="field">
          <label>Assign Delivery Partner</label>
          <select className="select" value={staffId} onChange={(e) => setStaffId(e.target.value)}>
            {db.deliveryStaff.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.vehicleNumber})</option>)}
          </select>
        </div>
        <div className="form-grid-2">
          <div className="field"><label>Tracking Number</label><input className="input" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} /></div>
          <div className="field"><label>Estimated Delivery Date</label><input type="date" className="input" value={eta} onChange={(e) => setEta(e.target.value)} /></div>
        </div>
        <button type="submit" className="btn btn-primary">Save &amp; Dispatch Order</button>
      </form>
    </div>
  );
}
