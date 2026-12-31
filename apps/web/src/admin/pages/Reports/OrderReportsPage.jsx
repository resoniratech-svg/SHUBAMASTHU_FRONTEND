import { getDbSnapshot } from '../../../services/mockStore';

export default function OrderReportsPage() {
  const orders = getDbSnapshot().orders;
  const counts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Reports</p>
        <h1 className="page-title" style={{ margin: 0 }}>Orders Breakdown Report</h1>
      </div>
      <div className="card-grid">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className="kpi-card">
            <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>{status.replace(/_/g, ' ')}</span>
            <span className="kpi-value">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
