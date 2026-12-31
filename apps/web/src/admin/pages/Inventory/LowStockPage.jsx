import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { adjustProductStock, getDbSnapshot } from '../../../services/mockStore';

export default function LowStockPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState(() => getDbSnapshot().products);
  const [quantities, setQuantities] = useState({});
  const low = products.filter((p) => p.stock <= 15);

  const parseQty = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    if (!Number.isInteger(num) || num <= 0) return NaN;
    return num;
  };

  const restock = (product) => {
    const qty = parseQty(quantities[product.id]);
    if (qty === null) {
      showToast('Enter a quantity to restock', 'warning');
      return;
    }
    if (Number.isNaN(qty)) {
      showToast('Enter a valid whole number greater than 0', 'error');
      return;
    }

    adjustProductStock(product.id, qty);
    const updatedProducts = getDbSnapshot().products;
    setProducts(updatedProducts);
    setQuantities((prev) => ({ ...prev, [product.id]: '' }));

    const updated = updatedProducts.find((item) => item.id === product.id);
    const nextStock = updated ? updated.stock : product.stock + qty;
    showToast(`Restocked +${qty} units for ${product.name} (now ${nextStock})`, 'success');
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
            {low.map((p) => {
              const rawVal = quantities[p.id] ?? '';
              const parsed = parseQty(rawVal);
              const isInvalid = parsed === null || Number.isNaN(parsed);

              return (
                <tr key={p.id}>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.sku}</td>
                  <td><span className={`badge ${p.stock <= 5 ? 'badge-error' : 'badge-warning'}`}>{p.stock} left</span></td>
                  <td>
                    <div className="stock-adjust-group">
                      <input
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        className="stock-adjust-input"
                        placeholder="Qty"
                        aria-label={`Restock quantity for ${p.name}`}
                        value={rawVal}
                        onChange={(e) => setQuantities((prev) => ({ ...prev, [p.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            restock(p);
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={isInvalid}
                        onClick={() => restock(p)}
                      >
                        Add Stock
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
