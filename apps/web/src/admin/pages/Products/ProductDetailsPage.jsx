import { Link, useParams } from 'react-router-dom';
import { formatCurrency } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function AdminProductDetailsPage() {
  const { productId } = useParams();
  const product = getDbSnapshot().products.find((p) => p.id === productId);
  if (!product) return <div className="card"><p>Product not found.</p></div>;

  return (
    <div className="page-shell">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">{product.sku}</p>
          <h1 className="page-title" style={{ margin: 0 }}>{product.name}</h1>
        </div>
        <div className="flex gap-2">
          <Link to={`/admin/products/${product.id}/edit`} className="btn btn-primary btn-sm">Edit Product</Link>
          <Link to={`/admin/products/${product.id}/variants`} className="btn btn-outline btn-sm">Manage Variants</Link>
          <Link to={`/products/${product.id}`} className="btn btn-outline btn-sm">View on Storefront</Link>
        </div>
      </div>
      <div className="editorial-grid">
        <div className="card">
          <img src={product.images?.[0]} alt={product.name} style={{ width: '100%', maxHeight: 420, objectFit: 'cover', objectPosition: 'top', borderRadius: 8 }} />
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div><strong>Brand:</strong> {product.brand}</div>
          <div><strong>Selling Price:</strong> {formatCurrency(product.price)}</div>
          <div><strong>MRP:</strong> {formatCurrency(product.compareAtPrice || product.price)}</div>
          <div><strong>Stock:</strong> {product.stock} units</div>
          <div><strong>Material:</strong> {product.material}</div>
          <div><strong>Sizes:</strong> {(product.sizes || []).join(', ')}</div>
          <p className="text-sm text-muted mt-2">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
