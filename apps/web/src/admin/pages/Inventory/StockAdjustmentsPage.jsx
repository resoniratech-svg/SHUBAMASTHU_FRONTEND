import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { adjustProductStock, getDbSnapshot } from '../../../services/mockStore';

export default function StockAdjustmentsPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState(() => getDbSnapshot().products);
  const [productId, setProductId] = useState(() => getDbSnapshot().products[0]?.id || '');
  const [delta, setDelta] = useState('10');

  const submit = (e) => {
    e.preventDefault();
    adjustProductStock(productId, Number(delta));
    setProducts(getDbSnapshot().products);
    showToast('Stock adjustment logged', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Inventory</p>
        <h1 className="page-title" style={{ margin: 0 }}>Stock Adjustments</h1>
      </div>
      <form onSubmit={submit} className="card" style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="field">
          <label>Select Product</label>
          <select className="select" value={productId} onChange={(e) => setProductId(e.target.value)}>
            {products.map((p) => <option key={p.id} value={p.id}>{p.sku} &mdash; {p.name} (Stock: {p.stock})</option>)}
          </select>
        </div>
        <div className="field">
          <label>Quantity Change (use negative to deduct)</label>
          <input type="number" className="input" required value={delta} onChange={(e) => setDelta(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Apply Adjustment</button>
      </form>
    </div>
  );
}
