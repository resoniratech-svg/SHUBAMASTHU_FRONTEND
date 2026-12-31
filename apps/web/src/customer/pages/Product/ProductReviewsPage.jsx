import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import ReviewsSection from '../../../components/common/ReviewsSection';
import { getProductById, getReviewsByProduct } from '../../../services/mockStore';

export default function ProductReviewsPage() {
  const { productId } = useParams();
  const { data: product } = useQuery({ queryKey: ['product', productId], queryFn: () => getProductById(productId) });
  const { data: reviews = [] } = useQuery({ queryKey: ['reviews', productId], queryFn: () => getReviewsByProduct(productId) });

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product?.name || 'Product', to: `/products/${productId}` },
          { label: 'Ratings & Reviews' },
        ]}
      />
      <div className="flex justify-between items-center flex-wrap gap-3 mt-2 mb-4">
        <span className="page-subtitle">{product?.name}</span>
        <Link to={`/products/${productId}`} className="btn btn-outline btn-sm">&larr; Back to Product</Link>
      </div>
      {product ? <ReviewsSection product={product} reviews={reviews} /> : null}
    </div>
  );
}
