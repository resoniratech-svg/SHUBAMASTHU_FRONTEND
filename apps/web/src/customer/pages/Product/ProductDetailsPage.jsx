import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Banknote,
  CheckCircle2,
  ChevronRight,
  FileText,
  Heart,
  PackageCheck,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Smartphone,
  Star,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { calculateDiscountPercent } from '@shubamasthu/utils';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useCart } from '../../../app/providers/CartProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { useWishlist } from '../../../app/providers/WishlistProvider';
import Modal from '../../../components/common/Modal';
import ProductCard from '../../../components/common/ProductCard';
import ReviewsSection from '../../../components/common/ReviewsSection';
import SizeChartDrawer from '../../../components/common/SizeChartDrawer';
import EmptyState from '../../../components/feedback/EmptyState';
import {
  checkPincodeServiceability,
  getProductById,
  getReviewsByProduct,
  listProducts,
} from '../../../services/mockStore';

function formatRupee(amount) {
  return `₹${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const { showToast } = useToast();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => getProductById(productId),
  });
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => getReviewsByProduct(productId),
    enabled: Boolean(productId),
  });
  const { data: allProducts = [] } = useQuery({
    queryKey: ['products', 'similar'],
    queryFn: () => listProducts(),
  });

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [sizeError, setSizeError] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [supplierOpen, setSupplierOpen] = useState(false);
  const [returnInfoOpen, setReturnInfoOpen] = useState(false);
  const [specsExpanded, setSpecsExpanded] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState(null);
  const [editingPin, setEditingPin] = useState(true);

  if (isLoading) {
    return (
      <div className="myntra-white-page">
        <div className="myntra-pdp-wrap">
          <div className="myntra-pdp-grid">
            <div className="skeleton" style={{ aspectRatio: '3 / 4' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="skeleton" style={{ height: 28, width: '70%' }} />
              <div className="skeleton" style={{ height: 42, width: '40%' }} />
              <div className="skeleton" style={{ height: 140 }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="myntra-white-page">
        <div className="container page-section">
          <EmptyState
            title="Product not found"
            description="This item may be archived or the link might be incorrect."
            actionLabel="Explore Shop"
            actionTo="/shop"
          />
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ['/images/prod-women-saree.jpg'];
  const activeImage = images[activeImageIdx] || images[0];
  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const wishlisted = isWishlisted(product.id);
  const effectiveColor = selectedColor || product.colors?.[0]?.name || '';
  const similar = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.categoryId === product.categoryId ? -1 : b.categoryId === product.categoryId ? 1 : 0))
    .slice(0, 5);

  const recommendedSize =
    product.sizes?.includes('M')
      ? 'M'
      : product.sizes?.includes('L')
        ? 'L'
        : product.sizes?.[0] || null;

  const specEntries = [
    ['Fabric', product.material || 'Cotton Blend'],
    ['Occasion', product.occasion || 'Casual'],
    ...Object.entries(product.specifications || {}),
    ['SKU', product.sku || product.id],
    ['Net Quantity', '1'],
    ['Net Quantity Unit', 'Piece'],
    ['Country of Origin', 'India'],
    ['Wash Care', product.specifications?.['Care'] || 'Dry Clean / Gentle Wash'],
  ].filter(([k, v], idx, arr) => v && arr.findIndex(([ak]) => ak.toLowerCase() === k.toLowerCase()) === idx);

  const visibleSpecs = specsExpanded ? specEntries : specEntries.slice(0, 6);

  const validateAndAdd = () => {
    if (product.sizes?.length && !selectedSize) {
      setSizeError('Please select a size before adding to bag.');
      showToast('Select a size first', 'error');
      return false;
    }
    setSizeError('');
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      imageUrl: images[0],
      unitPrice: product.price,
      compareAtPrice: product.compareAtPrice,
      size: selectedSize || product.sizes?.[0] || 'One Size',
      color: effectiveColor,
      maxStock: product.stock,
      quantity: 1,
    });
    return true;
  };

  const handleAddToBag = () => {
    if (validateAndAdd()) {
      showToast(`Added "${product.name}" to your bag`, 'success');
    }
  };

  const handlePinCheck = (e) => {
    e.preventDefault();
    const status = checkPincodeServiceability(pincode);
    setPinStatus(status);
    if (pincode.length === 6) {
      setEditingPin(false);
    }
  };

  return (
    <div className="myntra-white-page">
      <div className="myntra-pdp-wrap">
        <nav className="myntra-cat-breadcrumb" style={{ marginBottom: 16 }} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Clothing</Link>
          {product.categorySlug ? (
            <>
              <span>/</span>
              <Link to={`/category/${product.categorySlug}`}>{product.categoryName || product.categorySlug}</Link>
            </>
          ) : null}
          <span>/</span>
          <strong>{product.brand || 'SHUBAMASTHU'}</strong>
          <span>&gt;</span>
          <strong>More By {product.brand || 'SHUBAMASTHU'}</strong>
        </nav>

        <div className="myntra-pdp-grid">
          <div className={`myntra-pdp-gallery ${images.length === 1 ? 'is-single' : ''}`}>
            {images.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="myntra-pdp-tile"
                role="button"
                tabIndex={0}
                aria-label={`Zoom image ${idx + 1}`}
                onClick={() => {
                  setActiveImageIdx(idx);
                  setZoomOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setActiveImageIdx(idx);
                    setZoomOpen(true);
                  }
                }}
              >
                <img src={src} alt={`${product.name} view ${idx + 1}`} />
              </div>
            ))}
          </div>

          <div className="myntra-pdp-info">
            <h1 className="myntra-pdp-brand">{product.brand || 'SHUBAMASTHU'}</h1>
            <p className="myntra-pdp-name">{product.name}</p>

            <a href="#ratings-section" className="myntra-pdp-rating-box">
              <strong>{product.rating?.toFixed(1) || '4.6'}</strong>
              <Star size={12} fill="#14958f" color="#14958f" />
              <span className="sep">|</span>
              <span>{Math.max(product.reviewCount || 0, reviews.length)} Ratings</span>
            </a>

            <div className="myntra-pdp-price-block">
              <div className="myntra-pdp-price-row">
                <strong>{formatRupee(product.price)}</strong>
                {product.compareAtPrice > product.price ? (
                  <>
                    <span className="mrp">
                      MRP <del>{formatRupee(product.compareAtPrice)}</del>
                    </span>
                    <span className="off">({discount}% OFF)</span>
                  </>
                ) : null}
              </div>
              <div className="myntra-pdp-tax">inclusive of all taxes</div>
            </div>

            {product.colors?.length > 1 ? (
              <div className="myntra-pdp-block">
                <div className="myntra-pdp-label">
                  MORE COLORS <span className="muted-val">{effectiveColor}</span>
                </div>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`swatch-btn ${effectiveColor === c.name ? 'active' : ''}`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      aria-label={`Select colour ${c.name}`}
                      onClick={() => setSelectedColor(c.name)}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {product.sizes?.length ? (
              <div className="myntra-pdp-block">
                <div className="myntra-pdp-size-head">
                  <strong>SELECT SIZE</strong>
                  <button
                    type="button"
                    className="myntra-pdp-size-chart"
                    onClick={() => setSizeGuideOpen(true)}
                  >
                    SIZE CHART <ChevronRight size={13} />
                  </button>
                </div>

                <div className="myntra-pdp-sizes">
                  {product.sizes.map((size) => {
                    const isActive = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`myntra-pdp-size-circle ${isActive ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError('');
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {sizeError ? <p className="field-error mt-2">{sizeError}</p> : null}

                {recommendedSize ? (
                  <div className="myntra-pdp-size-rec">
                    <Ruler size={16} />
                    <span>
                      We recommend <strong>{recommendedSize}</strong> based on popular fit.
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="myntra-pdp-ctas">
              <button
                type="button"
                className="myntra-pdp-bag-btn"
                disabled={product.stock <= 0}
                onClick={handleAddToBag}
              >
                <ShoppingBag size={17} />
                <span>{product.stock <= 0 ? 'OUT OF STOCK' : 'ADD TO BAG'}</span>
              </button>
              <button
                type="button"
                className={`myntra-pdp-wish-btn ${wishlisted ? 'active' : ''}`}
                onClick={() => {
                  toggleItem(product.id);
                  showToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', 'info');
                }}
              >
                <Heart
                  size={17}
                  fill={wishlisted ? 'var(--color-primary)' : 'none'}
                  color={wishlisted ? 'var(--color-primary)' : '#282c3f'}
                />
                <span>{wishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
              </button>
            </div>

            <div className="myntra-pdp-seller-strip">
              <div className="myntra-pdp-mini-price">
                <strong>{formatRupee(product.price)}</strong>
                {product.compareAtPrice > product.price ? (
                  <>
                    <del>{formatRupee(product.compareAtPrice)}</del>
                    <span>({discount}% OFF)</span>
                  </>
                ) : null}
              </div>
              <div className="myntra-pdp-seller-line">
                Seller: <strong>SHUBAMASTHU Retail</strong>
              </div>
            </div>

            <div className="myntra-pdp-section">
              <div className="myntra-pdp-sec-title">
                DELIVERY OPTIONS <Truck size={16} />
              </div>

              {!editingPin && pincode.length === 6 ? (
                <div className="myntra-pdp-pin-saved">
                  <strong>
                    {pincode}
                    {user?.name ? ` (${user.name.trim().split(/\s+/)[0]})` : ''}
                  </strong>
                  <button type="button" onClick={() => setEditingPin(true)}>
                    CHANGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePinCheck} className="myntra-pdp-pin-box">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    aria-label="Delivery PIN code"
                  />
                  <button type="submit">Check</button>
                </form>
              )}

              {pinStatus ? (
                <div className={`myntra-pdp-pin-msg ${pinStatus.valid ? 'ok' : 'err'}`}>
                  {pinStatus.valid ? <CheckCircle2 size={14} /> : null}
                  <span>
                    {pinStatus.valid
                      ? `Delivery by ${pinStatus.estimatedDate}. ${pinStatus.message}`
                      : pinStatus.message}
                  </span>
                </div>
              ) : (
                <p className="myntra-pdp-pin-hint">
                  Please enter PIN code to check delivery time &amp; Pay on Delivery Availability
                </p>
              )}

              <div className="myntra-pdp-return-row">
                <span className="myntra-pdp-return-icon" aria-hidden="true">
                  <RotateCcw size={16} strokeWidth={1.8} />
                </span>
                <strong>Easy 14 days return &amp; exchange available</strong>
                <button
                  type="button"
                  className="myntra-pdp-more-info-btn"
                  onClick={() => setReturnInfoOpen(true)}
                >
                  MORE INFO <ChevronRight size={13} />
                </button>
              </div>

              <ul className="myntra-pdp-assurances">
                <li>100% Original Products</li>
                <li>Pay on delivery might be available</li>
                <li>Easy 14 days returns and exchanges</li>
              </ul>
            </div>

            <div className="myntra-pdp-section">
              <div className="myntra-pdp-sec-title">
                BEST OFFERS <Tag size={15} />
              </div>
              <p className="myntra-pdp-offer-text" style={{ marginBottom: 0 }}>
                Use code <strong>SHUBH20</strong> for 20% off above &#8377;2,499
              </p>
            </div>

            <div className="myntra-pdp-section">
              <div className="myntra-pdp-sec-title">
                PRODUCT DETAILS <FileText size={15} />
              </div>
              <p className="myntra-pdp-desc">{product.description}</p>

              <div className="myntra-pdp-subblock">
                <strong>Size &amp; Fit</strong>
                <span>Regular Fit &middot; Designed for effortless comfort</span>
              </div>

              <div className="myntra-pdp-subblock">
                <strong>Material &amp; Care</strong>
                <span>{product.material || 'Premium natural fabric'}</span>
              </div>

              <div className="myntra-pdp-subblock">
                <strong>Specifications</strong>
                <div className="myntra-pdp-specs-grid">
                  {visibleSpecs.map(([k, v]) => (
                    <div key={k} className="myntra-pdp-spec-cell">
                      <small>{k}</small>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
                {specEntries.length > 6 ? (
                  <button
                    type="button"
                    className="myntra-pdp-more-btn"
                    onClick={() => setSpecsExpanded((v) => !v)}
                  >
                    {specsExpanded ? 'See Less' : 'See More'}
                  </button>
                ) : null}
              </div>
            </div>

            <div id="ratings-section" className="myntra-pdp-section">
              <ReviewsSection product={product} reviews={reviews} variant="inline" />
            </div>

            <div className="myntra-pdp-code-block">
              <div>
                Product Code: <strong>{product.sku || product.id}</strong>
              </div>
              <div>
                Seller: <span className="accent">SHUBAMASTHU Retail Pvt. Ltd.</span>
              </div>
              <button
                type="button"
                className="myntra-pdp-more-btn"
                onClick={() => setSupplierOpen(true)}
              >
                View Supplier Information
              </button>
            </div>
          </div>
        </div>

        {similar.length > 0 ? (
          <section className="myntra-pdp-similar">
            <h2>SIMILAR PRODUCTS</h2>
            <div className="myntra-catalog-grid">
              {similar.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <div className="pdp-mobile-sticky-bar">
        <button
          type="button"
          className="btn btn-outline"
          style={{ flex: 0.4 }}
          onClick={() => toggleItem(product.id)}
          aria-label="Toggle wishlist"
        >
          <Heart
            size={17}
            fill={wishlisted ? 'var(--color-primary)' : 'none'}
            color={wishlisted ? 'var(--color-primary)' : 'currentColor'}
          />
        </button>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={product.stock <= 0}
          onClick={handleAddToBag}
        >
          <ShoppingBag size={17} /> ADD TO BAG
        </button>
      </div>

      <SizeChartDrawer
        open={sizeGuideOpen}
        product={product}
        selectedSize={selectedSize}
        recommendedSize={recommendedSize}
        wishlisted={wishlisted}
        onSelectSize={(size) => {
          setSelectedSize(size);
          setSizeError('');
        }}
        onAddToBag={(chosenSize) => {
          const finalSize = selectedSize || chosenSize || product.sizes?.[0] || 'One Size';
          addItem({
            productId: product.id,
            name: product.name,
            brand: product.brand,
            imageUrl: images[0],
            unitPrice: product.price,
            compareAtPrice: product.compareAtPrice,
            size: finalSize,
            color: effectiveColor,
            maxStock: product.stock,
            quantity: 1,
          });
          showToast(`Added "${product.name}" (${finalSize}) to your bag`, 'success');
        }}
        onToggleWishlist={() => {
          toggleItem(product.id);
          showToast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', 'info');
        }}
        onClose={() => setSizeGuideOpen(false)}
      />

      <Modal open={zoomOpen} title={product.name} onClose={() => setZoomOpen(false)}>
        <img
          src={activeImage}
          alt={product.name}
          style={{ width: '100%', objectFit: 'contain', maxHeight: '72vh' }}
        />
      </Modal>

      <Modal open={supplierOpen} title="More Information" onClose={() => setSupplierOpen(false)}>
        <div className="myntra-supplier-info">
          <p>Product Code : {product.sku || product.id}</p>
          <div>
            <strong>Manufacturer Details</strong>
            <span>
              SHUBAMASTHU Retail Pvt. Ltd., 100 Feet Road, Indiranagar, Bengaluru, Karnataka
              560038.
            </span>
          </div>
          <div>
            <strong>Packer Details</strong>
            <span>
              SHUBAMASTHU Retail Pvt. Ltd., 100 Feet Road, Indiranagar, Bengaluru, Karnataka
              560038.
            </span>
          </div>
          <div>
            <strong>Country of Origin</strong>
            <span>India</span>
          </div>
        </div>
      </Modal>

      {returnInfoOpen ? (
        <div
          className="myntra-size-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Easy Exchange and Return"
          onClick={() => setReturnInfoOpen(false)}
        >
          <div className="myntra-ret-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="myntra-ret-header">
              <button
                type="button"
                className="myntra-ret-close"
                aria-label="Close return info"
                onClick={() => setReturnInfoOpen(false)}
              >
                <X size={22} strokeWidth={1.6} />
              </button>
              <div>
                <h3>Easy Exchange &amp; Return</h3>
                <span>HOW IT WORKS?</span>
              </div>
            </div>

            <div className="myntra-ret-body">
              <section className="myntra-ret-section">
                <h4>EASY EXCHANGES</h4>
                <div className="myntra-ret-steps">
                  <div className="myntra-ret-step">
                    <span className="step-num">1</span>
                    <span className="step-art"><Smartphone size={22} strokeWidth={1.5} /></span>
                    <p>
                      Go to <strong>Menu &gt; My Orders &gt; Exchange</strong> and select the time
                      slot for exchange
                    </p>
                  </div>
                  <div className="myntra-ret-step">
                    <span className="step-num">2</span>
                    <span className="step-art"><PackageCheck size={22} strokeWidth={1.5} /></span>
                    <p>Delivery agent will deliver the new product and pick up the old one</p>
                  </div>
                  <div className="myntra-ret-step">
                    <span className="step-num">3</span>
                    <span className="step-art"><Truck size={22} strokeWidth={1.5} /></span>
                    <p>No additional payment needed</p>
                  </div>
                </div>
              </section>

              <section className="myntra-ret-section">
                <h4>EASY RETURNS</h4>
                <div className="myntra-ret-steps">
                  <div className="myntra-ret-step">
                    <span className="step-num">1</span>
                    <span className="step-art"><Smartphone size={22} strokeWidth={1.5} /></span>
                    <p>
                      Go to <strong>Menu &gt; My Orders &gt; Return</strong> and select the time
                      slot and mode for return
                    </p>
                  </div>
                  <div className="myntra-ret-step">
                    <span className="step-num">2</span>
                    <span className="step-art"><PackageCheck size={22} strokeWidth={1.5} /></span>
                    <p>Delivery agent will pick up the product</p>
                  </div>
                  <div className="myntra-ret-step">
                    <span className="step-num">3</span>
                    <span className="step-art"><Banknote size={22} strokeWidth={1.5} /></span>
                    <p>Refund will be processed in 7&ndash;14 days after the quality check</p>
                  </div>
                </div>
              </section>
            </div>

            <div className="myntra-ret-note">
              <strong>Note:</strong> The product should not be damaged and the price tags should be
              intact. T&amp;C applicable
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
