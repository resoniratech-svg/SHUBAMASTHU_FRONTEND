import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, upsertAdminProduct } from '../../../services/mockStore';

export default function ProductVariantsPage() {
  const { productId } = useParams();
  const { showToast } = useToast();
  const product = getDbSnapshot().products.find((p) => p.id === productId);
  const [sizes, setSizes] = useState(product?.sizes || []);
  const [newSize, setNewSize] = useState('');

  if (!product) return <div className="card"><p>Product not found.</p></div>;

  const addSize = (e) => {
    e.preventDefault();
    if (!newSize.trim()) return;
    const next = [...new Set([...sizes, newSize.trim()])];
    setSizes(next);
    upsertAdminProduct({ id: product.id, sku: product.sku, name: product.name, sizes: next });
    setNewSize('');
    showToast(`Added variant size ${newSize.trim()}`, 'success');
  };

  return (
    <div className="page-shell" style={{ maxWidth: 680 }}>
      <div className="flex justify-between items-center">
        <div>
          <p className="page-eyebrow">Variants</p>
          <h1 className="page-title" style={{ margin: 0 }}>{product.name}</h1>
        </div>
        <Link to={`/admin/products/${product.id}`} className="btn btn-outline btn-sm">&larr; Back</Link>
      </div>
      <div className="card">
        <h2 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Active Sizes</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {sizes.map((s) => (
            <span key={s} className="badge badge-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}>{s}</span>
          ))}
        </div>
        <form onSubmit={addSize} className="flex gap-2">
          <input className="input" placeholder="e.g., XXL or 46" value={newSize} onChange={(e) => setNewSize(e.target.value)} />
          <button type="submit" className="btn btn-primary">Add Size</button>
        </form>
      </div>
    </div>
  );
}
