import { Link } from 'react-router-dom';
import { formatCurrency } from '@shubamasthu/utils';
import { Plus, AlertTriangle, ArrowRight } from 'lucide-react';
import { getDbSnapshot } from '../../../services/mockStore';
import { ROUTES } from '../../../app/router/routePaths';

const MONTHLY_SALES = [
  { label: 'Jul', value: 185000 },
  { label: 'Aug', value: 242000 },
  { label: 'Sep', value: 310000 },
  { label: 'Oct', value: 488000 },
  { label: 'Nov', value: 520000 },
  { label: 'Dec', value: 412000 },
];

export default function DashboardPage() {
  const db = getDbSnapshot();
  const totalRevenue = db.orders.reduce((s, o) => s + Number(o.total || 0), 0);
  const pendingOrders = db.orders.filter((o) =>
    ['confirmed', 'processing', 'packed'].includes(o.status),
  ).length;
  const lowStock = db.products.filter((p) => p.stock <= 5);
  const maxSale = Math.max(...MONTHLY_SALES.map((m) => m.value));

  return (
    <div className="page-shell">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Admin Overview</p>
          <h1 className="page-title" style={{ margin: 0 }}>Dashboard</h1>
        </div>
        <Link to={ROUTES.ADMIN.ADD_PRODUCT} className="btn btn-primary btn-sm">
          <Plus size={16} /> Add New Product
        </Link>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Total Revenue</span>
          <span className="kpi-value">{formatCurrency(totalRevenue)}</span>
          <span className="text-xs text-success fw-600">{db.orders.length} orders recorded</span>
        </div>
        <div className="kpi-card">
          <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Pending Fulfilment</span>
          <span className="kpi-value">{pendingOrders}</span>
          <Link to={ROUTES.ADMIN.ORDERS} className="text-xs text-primary fw-600">Review orders &rarr;</Link>
        </div>
        <div className="kpi-card">
          <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Active Products</span>
          <span className="kpi-value">{db.products.filter((p) => p.isActive).length}</span>
          <Link to={ROUTES.ADMIN.PRODUCTS} className="text-xs text-primary fw-600">Manage catalog &rarr;</Link>
        </div>
        <div className="kpi-card">
          <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>Low Stock Alerts</span>
          <span className="kpi-value" style={{ color: lowStock.length ? 'var(--color-error)' : 'var(--color-success)' }}>
            {lowStock.length}
          </span>
          <Link to={ROUTES.ADMIN.INVENTORY} className="text-xs text-primary fw-600">Adjust stock &rarr;</Link>
        </div>
      </div>

      <div className="editorial-grid">
        <div className="card">
          <div className="flex justify-between items-center mb-2">
            <h2 style={{ margin: 0, fontSize: '1rem' }}>Revenue Trend (Demo Analytics)</h2>
            <span className="badge badge-gold">Last 6 Months</span>
          </div>
          <div className="bar-chart">
            {MONTHLY_SALES.map((m) => (
              <div key={m.label} className="bar-col">
                <div
                  className="bar-fill"
                  style={{ height: `${Math.round((m.value / maxSale) * 100)}%` }}
                  title={`${m.label}: ${formatCurrency(m.value)}`}
                />
                <span className="text-xs text-muted fw-600">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-3">
            <h2 style={{ margin: 0, fontSize: '1rem' }}>Low Stock Watchlist</h2>
            <Link to={ROUTES.ADMIN.INVENTORY} className="text-xs text-primary fw-700">View All</Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-muted">All products are comfortably stocked.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {lowStock.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2" style={{ padding: '0.5rem', background: 'var(--color-error-bg)', borderRadius: 6 }}>
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={15} color="#b91c1c" />
                    <div>
                      <div className="text-sm fw-600">{p.name}</div>
                      <div className="text-xs text-muted">{p.sku}</div>
                    </div>
                  </div>
                  <span className="badge badge-error">{p.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Recent Orders</h2>
          <Link to={ROUTES.ADMIN.ORDERS} className="section-link">
            All Orders <ArrowRight size={14} />
          </Link>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {db.orders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.orderNumber}</strong></td>
                  <td>{o.shippingAddress?.fullName || 'Customer'}</td>
                  <td>{o.items.reduce((s, i) => s + i.quantity, 0)}</td>
                  <td><strong>{formatCurrency(o.total)}</strong></td>
                  <td><span className="badge badge-gold">{o.status.replace(/_/g, ' ')}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
