import { formatCurrency } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function InventoryReportsPage() {
  const products = getDbSnapshot().products;
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);
  const stockValue = products.reduce((s, p) => s + p.stock * p.price, 0);
  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Reports</p>
        <h1 className="page-title" style={{ margin: 0 }}>Inventory Valuation Report</h1>
      </div>
      <div className="kpi-grid">
        <div className="kpi-card"><span className="text-xs text-muted fw-700">TOTAL SKUs</span><span className="kpi-value">{products.length}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">TOTAL UNITS</span><span className="kpi-value">{totalUnits}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">EST. RETAIL VALUE</span><span className="kpi-value">{formatCurrency(stockValue)}</span></div>
        <div className="kpi-card"><span className="text-xs text-muted fw-700">LOW STOCK SKUs</span><span className="kpi-value">{products.filter((p) => p.stock <= 5).length}</span></div>
      </div>
    </div>
  );
}
