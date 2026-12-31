import { Link } from 'react-router-dom';
import { ROUTES } from '../../../app/router/routePaths';
import { getDbSnapshot } from '../../../services/mockStore';

export default function DeliveryPage() {
  const { deliveryStaff, orders, deliveries = [] } = getDbSnapshot();
  return (
    <div className="page-shell">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Logistics</p>
          <h1 className="page-title" style={{ margin: 0 }}>Delivery Operations</h1>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link to={ROUTES.ADMIN.ASSIGN_DELIVERY} className="btn btn-primary btn-sm">Assign Delivery</Link>
          <Link to={ROUTES.ADMIN.DELIVERY_STAFF} className="btn btn-outline btn-sm">Delivery Staff</Link>
          <Link to={ROUTES.ADMIN.TRACKING} className="btn btn-outline btn-sm">Post Tracking Update</Link>
        </div>
      </div>
      <div className="card-grid">
        {deliveryStaff.map((s) => (
          <div key={s.id} className="card">
            <div className="flex justify-between items-center mb-2">
              <strong>{s.name}</strong>
              <span className={`badge ${s.isAvailable ? 'badge-success' : 'badge-warning'}`}>
                {s.isAvailable ? 'Available' : 'On Route'}
              </span>
            </div>
            <div className="text-sm text-muted">{s.phone}</div>
            <div className="text-xs text-muted mt-2">Vehicle: {s.vehicleNumber}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Active Dispatch Queue</h2>
        <p className="text-sm text-muted" style={{ margin: 0 }}>
          {orders.filter((o) => !['delivered', 'cancelled'].includes(o.status)).length} active orders
          awaiting fulfilment &middot; {deliveries.length} tracked shipments.
        </p>
      </div>
    </div>
  );
}
