import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { adjustProductStock, getDbSnapshot } from '../../../services/mockStore';

export default function LowStockPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState(() => getDbSnapshot().products);
  const low = products.filter((p) => p.stock <= 15);

  const restock = (id, qty) => {
    adjustProductStock(id, qty);
    setProducts(getDbSnapshot().products);
    showToast(`Restocked +${qty} units`, 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Inventory</p>
        <h1 className="page-title" style={{ margin: 0 }}>Low Stock Alerts ({low.length})</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Restock</th></tr></thead>
          <tbody>
            {low.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.name}</strong></td>
                <td>{p.sku}</td>
                <td><span className={`badge ${p.stock <= 5 ? 'badge-error' : 'badge-warning'}`}>{p.stock} left</span></td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => restock(p.id, 10)}>+10</button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => restock(p.id, 25)}>+25</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
