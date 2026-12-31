import { formatCurrency } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function SalesReportsPage() {
  const db = getDbSnapshot();
  const revenue = db.orders.reduce((s, o) => s + Number(o.total || 0), 0);
  const avgOrder = db.orders.length ? revenue / db.orders.length : 0;
  const unitsSold = db.orders.reduce(
    (s, o) => s + (o.items || []).reduce((itemSum, item) => itemSum + Number(item.quantity || 0), 0),
    0,
  );

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Reports</p>
        <h1 className="page-title" style={{ margin: 0 }}>Sales Report</h1>
      </div>
      <div className="kpi-grid">
        <div className="kpi-card"><span className="text-xs text-muted fw-700">GROSS REVENUE</span><span className="kpi-value">{formatCurrency(revenue)}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">ORDERS</span><span className="kpi-value">{db.orders.length}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">AVG ORDER VALUE</span><span className="kpi-value">{formatCurrency(avgOrder)}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">UNITS SOLD</span><span className="kpi-value">{unitsSold}</span></div>
      </div>
    </div>
  );
}
