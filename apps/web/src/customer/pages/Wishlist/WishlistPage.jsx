import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, X } from 'lucide-react';
import { calculateDiscountPercent } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { useWishlist } from '../../../app/providers/WishlistProvider';
import QuickAddModal from '../../../components/common/QuickAddModal';
import EmptyState from '../../../components/feedback/EmptyState';
import { listProducts } from '../../../services/mockStore';

function formatRs(amount) {
  return `Rs.${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}

export default function WishlistPage() {
  const { items: ids, removeItem } = useWishlist();
  const { showToast } = useToast();
  const [movingProduct, setMovingProduct] = useState(null);
  const { data: allProducts = [] } = useQuery({
    queryKey: ['products', 'wishlist'],
    queryFn: () => listProducts(),
  });

  const savedProducts = allProducts.filter((p) => ids.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="myntra-white-page">
        <div className="container page-section">
          <EmptyState
            icon={<Heart size={28} />}
            title="Your wishlist is empty"
            description="Save styles you love while browsing and move them to your bag whenever you are ready."
            actionLabel="Explore Collections"
            actionTo="/shop"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="myntra-white-page">
      <div className="myntra-wishlist-container">
        <h1 className="myntra-wishlist-heading">
          <strong>My Wishlist</strong> <span>{savedProducts.length} items</span>
        </h1>

        <div className="myntra-wishlist-grid">
          {savedProducts.map((product) => {
            const outOfStock = product.stock <= 0;
            const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
            return (
              <article key={product.id} className="myntra-wish-card">
                <div className={`myntra-wish-media ${outOfStock ? 'is-oos' : ''}`}>
                  <Link to={`/products/${product.id}`}>
                    <img src={product.images?.[0]} alt={product.name} />
                  </Link>
                  <button
                    type="button"
                    className="myntra-wish-remove"
                    aria-label={`Remove ${product.name} from wishlist`}
                    onClick={() => {
                      removeItem(product.id);
                      showToast('Removed from wishlist', 'info');
                    }}
                  >
                    <X size={13} strokeWidth={2.2} />
                  </button>
                  {outOfStock ? (
                    <span className="myntra-wish-oos-bar">OUT OF STOCK</span>
                  ) : null}
                </div>

                <div className="myntra-wish-body">
                  <Link to={`/products/${product.id}`} className="myntra-wish-title" title={product.name}>
                    {product.name}
                  </Link>
                  <div className="myntra-wish-price">
                    <strong>{formatRs(product.price)}</strong>
                    {product.compareAtPrice > product.price ? (
                      <>
                        <del>{formatRs(product.compareAtPrice)}</del>
                        <span>({discount}% OFF)</span>
                      </>
                    ) : null}
                  </div>
                </div>

                {outOfStock ? (
                  <Link
                    to={product.categorySlug ? `/category/${product.categorySlug}` : '/shop'}
                    className="myntra-wish-action"
                  >
                    SHOW SIMILAR
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="myntra-wish-action"
                    onClick={() => setMovingProduct(product)}
                  >
                    MOVE TO BAG
                  </button>
                )}
              </article>
            );
          })}
        </div>

        <QuickAddModal
          open={Boolean(movingProduct)}
          product={movingProduct}
          onClose={() => setMovingProduct(null)}
          onAdded={() => {
            if (movingProduct) removeItem(movingProduct.id);
          }}
        />
      </div>
    </div>
  );
}
