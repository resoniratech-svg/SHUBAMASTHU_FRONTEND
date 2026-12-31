import { useQuery } from '@tanstack/react-query';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import ProductCard from '../../../components/common/ProductCard';
import { listProducts } from '../../../services/mockStore';

export default function OffersPage() {
  const { data: products = [] } = useQuery({
    queryKey: ['products', 'offers'],
    queryFn: () => listProducts({ minDiscount: 25, sort: 'discount' }),
  });

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Offers' }]} />
      <h1 className="page-title mt-2">Season Offers &amp; Deals</h1>
      <p className="page-subtitle mb-4">
        Explore top discounted styles — savings apply automatically on product prices.
      </p>

      <h2 className="section-title mb-4">Top Discounted Styles (25%+ Off)</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
