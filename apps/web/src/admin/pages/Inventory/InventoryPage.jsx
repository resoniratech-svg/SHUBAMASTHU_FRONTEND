import { useState } from 'react';
import { formatCurrency } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { adjustProductStock, getDbSnapshot } from '../../../services/mockStore';

export default function InventoryPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState(() => getDbSnapshot().products);
  const [quantities, setQuantities] = useState({});

  const parseQty = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    if (!Number.isInteger(num) || num <= 0) return NaN;
    return num;
  };

  const setRowQty = (id, value) => {
    setQuantities((prev) => ({ ...prev, [id]: value }));
  };

  const applyAdjustment = (product, direction) => {
    const qty = parseQty(quantities[product.id]);
    if (qty === null) {
      showToast('Enter a quantity first', 'warning');
      return;
    }
    if (Number.isNaN(qty)) {
      showToast('Enter a valid whole number greater than 0', 'error');
      return;
    }

    const delta = direction === 'add' ? qty : -Math.min(qty, product.stock);
    if (delta === 0) {
      showToast(`${product.name} is already out of stock`, 'warning');
      return;
    }

    adjustProductStock(product.id, delta);
    const updatedProducts = getDbSnapshot().products;
    setProducts(updatedProducts);
    setRowQty(product.id, '');

    const updated = updatedProducts.find((item) => item.id === product.id);
    const nextStock = updated ? updated.stock : Math.max(0, product.stock + delta);
    const actionLabel = delta > 0 ? `Added ${delta}` : `Reduced ${Math.abs(delta)}`;
    showToast(`${actionLabel} units for ${product.name} (now ${nextStock})`, 'success');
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
              <th>Adjust Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const rawVal = quantities[p.id] ?? '';
              const parsed = parseQty(rawVal);
              const isInvalid = parsed === null || Number.isNaN(parsed);

              return (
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
                    <div className="stock-adjust-group">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        className="stock-adjust-input"
                        placeholder="Qty"
                        aria-label={`Quantity to add or reduce for ${p.name}`}
                        value={rawVal}
                        onChange={(e) => setRowQty(p.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            applyAdjustment(p, 'add');
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={isInvalid}
                        onClick={() => applyAdjustment(p, 'add')}
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={isInvalid || p.stock <= 0}
                        onClick={() => applyAdjustment(p, 'reduce')}
                      >
                        Reduce
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
