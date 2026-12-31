import { useQuery } from '@tanstack/react-query';
import { Tag, Copy } from 'lucide-react';
import { useToast } from '../../../app/providers/ToastProvider';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import ProductCard from '../../../components/common/ProductCard';
import { listCoupons, listProducts } from '../../../services/mockStore';

export default function OffersPage() {
  const { showToast } = useToast();
  const { data: coupons = [] } = useQuery({ queryKey: ['coupons'], queryFn: listCoupons });
  const { data: products = [] } = useQuery({
    queryKey: ['products', 'offers'],
    queryFn: () => listProducts({ minDiscount: 25, sort: 'discount' }),
  });

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Offers' }]} />
      <h1 className="page-title mt-2">Offers &amp; Season Coupons</h1>
      <p className="page-subtitle mb-4">Copy a code below and apply it in your shopping bag.</p>

      <div className="card-grid mb-4">
        {coupons.map((c) => (
          <div key={c.code} className="card" style={{ borderStyle: 'dashed', borderColor: 'var(--color-primary)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="badge badge-primary">
                <Tag size={12} /> {c.code}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  navigator.clipboard?.writeText(c.code);
                  showToast(`Copied code ${c.code}`, 'success');
                }}
              >
                <Copy size={13} /> Copy
              </button>
            </div>
            <strong>{c.title}</strong>
            <p className="text-sm text-muted" style={{ margin: '0.3rem 0' }}>{c.description}</p>
            <div className="text-xs text-muted">Valid till {c.expiresAt}</div>
          </div>
        ))}
      </div>

      <h2 className="section-title mb-4">Top Discounted Styles (25%+ Off)</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
