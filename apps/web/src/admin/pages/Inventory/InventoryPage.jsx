import { useState } from 'react';
import { formatCurrency } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { adjustProductStock, getDbSnapshot } from '../../../services/mockStore';

export default function InventoryPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState(() => getDbSnapshot().products);

  const adjust = (id, delta) => {
    adjustProductStock(id, delta);
    setProducts(getDbSnapshot().products);
    showToast(`Stock updated (${delta >= 0 ? '+' : ''}${delta})`, 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Operations</p>
        <h1 className="page-title" style={{ margin: 0 }}>Inventory Management</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Current Stock</th>
              <th>Quick Adjust</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.name}</strong></td>
                <td>{p.sku}</td>
                <td>{formatCurrency(p.price)}</td>
                <td>
                  <span className={`badge ${p.stock <= 5 ? 'badge-error' : 'badge-success'}`}>
                    {p.stock} units
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => adjust(p.id, -1)}>&minus;1</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => adjust(p.id, 5)}>+5</button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => adjust(p.id, 20)}>+20</button>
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
