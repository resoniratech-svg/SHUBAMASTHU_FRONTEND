import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Layers, Star } from 'lucide-react';
import { calculateDiscountPercent } from '@shubamasthu/utils';
import { useToast } from '../../app/providers/ToastProvider';
import { useWishlist } from '../../app/providers/WishlistProvider';

function formatRs(amount) {
  return `Rs. ${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}

export default function ProductCard({ product }) {
  const { isWishlisted, toggleItem } = useWishlist();
  const { showToast } = useToast();
  const [hovered, setHovered] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const timerRef = useRef(null);

  const images = product.images?.length ? product.images : ['/images/prod-women-saree.jpg'];
  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const sizesText = product.sizes?.length ? product.sizes.join(', ') : 'One Size';

  useEffect(() => {
    if (hovered && images.length > 1) {
      timerRef.current = window.setInterval(() => {
        setSlideIdx((prev) => (prev + 1) % images.length);
      }, 1150);
    } else {
      setSlideIdx(0);
    }
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [hovered, images.length]);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = !wishlisted;
    toggleItem(product.id);
    showToast(
      added ? `Saved "${product.name}" to wishlist` : `Removed "${product.name}" from wishlist`,
      'info',
    );
  };

  const activeImage = images[slideIdx] || images[0];

  return (
      <article
        className={`product-card myntra-hover-card ${hovered ? 'is-hovered' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="product-card-media">
          <Link to={`/products/${product.id}`} aria-label={product.name}>
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              className="primary-img"
            />
          </Link>

          <div className="product-card-badges">
            {product.stock <= 0 ? (
              <span className="badge badge-error">Out of stock</span>
            ) : (
              (product.badges || []).slice(0, 1).map((b) => (
                <span
                  key={b}
                  className={`badge ${
                    b === 'BESTSELLER'
                      ? 'badge-primary'
                      : b === 'LOW STOCK'
                        ? 'badge-error'
                        : b === 'HANDLOOM' || b === 'ORGANIC'
                          ? 'badge-teal'
                          : 'badge-gold'
                  }`}
                >
                  {b}
                </span>
              ))
            )}
          </div>

          {product.rating && !hovered ? (
            <div className="product-rating-pill" aria-label={`Rated ${product.rating} out of 5`}>
              <span>{product.rating.toFixed(1)}</span>
              <Star size={11} fill="#14958f" color="#14958f" />
              <span className="sep">|</span>
              <span className="text-muted">{product.reviewCount || 0}</span>
            </div>
          ) : null}

          <Link
            to={product.categorySlug ? `/category/${product.categorySlug}` : '/shop'}
            className="myntra-card-similar-btn"
            aria-label="View similar styles"
            title="View Similar"
            onClick={(e) => e.stopPropagation()}
          >
            <Layers size={15} strokeWidth={1.8} />
          </Link>
        </div>

        <div className="myntra-card-body-wrap">
          {hovered ? (
            <div className="myntra-card-hover-panel">
              {images.length > 1 ? (
                <div className="myntra-card-dots" aria-hidden="true">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      tabIndex={-1}
                      className={idx === slideIdx ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSlideIdx(idx);
                      }}
                    />
                  ))}
                </div>
              ) : null}

              <button
                type="button"
                className={`myntra-card-wish-btn ${wishlisted ? 'is-wishlisted' : ''}`}
                onClick={handleWishlist}
                aria-pressed={wishlisted}
              >
                <Heart
                  size={15}
                  fill={wishlisted ? '#ff3f6c' : 'none'}
                  color={wishlisted ? '#ff3f6c' : '#282c3f'}
                />
                <span>{wishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
              </button>

              <Link to={`/products/${product.id}`} className="myntra-card-sizes">
                Sizes: {sizesText}
              </Link>
            </div>
          ) : (
            <Link to={`/products/${product.id}`} className="myntra-card-default-info">
              <span className="product-brand">{product.brand || 'SHUBAMASTHU'}</span>
              <span className="product-title" title={product.name}>
                {product.name}
              </span>
            </Link>
          )}

          <Link to={`/products/${product.id}`} className="myntra-card-price-row">
            <strong>{formatRs(product.price)}</strong>
            {product.compareAtPrice > product.price ? (
              <>
                <del>{formatRs(product.compareAtPrice)}</del>
                <span>({discount}% OFF)</span>
              </>
            ) : null}
          </Link>
        </div>
      </article>
  );
}
