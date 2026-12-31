import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Smartphone,
} from 'lucide-react';
import ProductCard from '../../../components/common/ProductCard';
import ProductGridSkeleton from '../../../components/feedback/ProductGridSkeleton';
import { listBanners, listCategories, listProducts } from '../../../services/mockStore';

function HeroCarousel({ banners }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!banners.length || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [banners.length, paused]);

  if (!banners.length) return null;
  const active = banners[index] || banners[0];

  return (
    <section
      className="hero-carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slide">
        <img src={active.desktopImage} alt={active.title} />
        <div className="hero-scrim">
          <div className="container">
            <div className="hero-content">
              <span className="hero-eyebrow">{active.eyebrow}</span>
              <h1 className="hero-title">{active.title}</h1>
              <p className="hero-subtitle">{active.subtitle}</p>
              <div className="flex gap-3 flex-wrap">
                <Link to={active.destinationUrl} className="btn btn-primary btn-lg">
                  {active.ctaText} <ArrowRight size={17} />
                </Link>
                <Link
                  to="/offers"
                  className="btn btn-outline btn-lg"
                  style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.5)' }}
                >
                  View Season Offers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {banners.length > 1 ? (
        <>
          <button
            type="button"
            className="hero-nav-btn prev"
            onClick={() => setIndex((prev) => (prev - 1 + banners.length) % banners.length)}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="hero-nav-btn next"
            onClick={() => setIndex((prev) => (prev + 1) % banners.length)}
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
          <div className="hero-dots" role="tablist" aria-label="Slide selector">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${b.title}`}
                className={`hero-dot ${i === index ? 'active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}

export default function HomePage() {
  const { data: banners = [] } = useQuery({ queryKey: ['banners'], queryFn: listBanners });
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: listCategories });
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products', 'home'],
    queryFn: () => listProducts(),
  });

  const trending = products.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div>
      <HeroCarousel banners={banners} />

      {/* Shop by Category */}
      <section className="page-section container">
        <div className="section-header">
          <div>
            <p className="page-eyebrow">Curated Departments</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <Link to="/shop" className="section-link">
            All Categories <ArrowRight size={14} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.slug}`} className="category-tile">
              <div className="category-tile-media">
                <img src={cat.imageUrl} alt={cat.name} loading="lazy" />
              </div>
              <span className="category-tile-label">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Split Banners */}
      <section className="page-section container" style={{ paddingTop: 0 }}>
        <div className="editorial-grid">
          <Link to="/category/women" className="editorial-card">
            <img src="/images/prod-women-saree.jpg" alt="Heritage Silk Edit" loading="lazy" />
            <div className="editorial-overlay">
              <span className="page-eyebrow" style={{ color: '#f5c976' }}>
                Women&rsquo;s Festive
              </span>
              <h3 className="font-serif" style={{ margin: '0.25rem 0 0.5rem', fontSize: '1.65rem' }}>
                Heritage Handloom Sarees
              </h3>
              <span className="flex items-center gap-2 text-sm fw-700">
                Explore Collection <ArrowRight size={15} />
              </span>
            </div>
          </Link>
          <Link to="/category/men" className="editorial-card">
            <img src="/images/prod-men-kurta.jpg" alt="Royal Linen Menswear" loading="lazy" />
            <div className="editorial-overlay">
              <span className="page-eyebrow" style={{ color: '#f5c976' }}>
                Men&rsquo;s Tailoring
              </span>
              <h3 className="font-serif" style={{ margin: '0.25rem 0 0.5rem', fontSize: '1.65rem' }}>
                Woven Linen Kurtas &amp; Blazers
              </h3>
              <span className="flex items-center gap-2 text-sm fw-700">
                Shop Menswear <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Trending Now */}
      <section className="page-section container">
        <div className="section-header">
          <div>
            <p className="page-eyebrow">Most Loved This Week</p>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <Link to="/shop?sort=popular" className="section-link">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="product-grid">
            {(trending.length ? trending : products.slice(0, 4)).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Budget Shopping Strip */}
      <section className="page-section container" style={{ paddingTop: '0.5rem' }}>
        <div className="section-header">
          <div>
            <p className="page-eyebrow">Value Finds</p>
            <h2 className="section-title">Shop by Budget</h2>
          </div>
        </div>
        <div className="budget-grid">
          {[
            { label: 'Everyday Finds', price: 'Under ₹1,499', to: '/shop?maxPrice=1499' },
            { label: 'Smart Staples', price: 'Under ₹1,999', to: '/shop?maxPrice=1999' },
            { label: 'Festive Ready', price: 'Under ₹2,999', to: '/shop?maxPrice=2999' },
            { label: 'Heirloom Edit', price: 'Under ₹4,999', to: '/shop?maxPrice=4999' },
          ].map((tier) => (
            <Link key={tier.price} to={tier.to} className="budget-card">
              <div className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {tier.label}
              </div>
              <div className="budget-price">{tier.price}</div>
              <span className="text-xs text-primary fw-700">Shop Now &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="page-section container">
        <div className="section-header">
          <div>
            <p className="page-eyebrow">Fresh Drops</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link to="/shop?sort=newest" className="section-link">
            Explore New <ArrowRight size={14} />
          </Link>
        </div>
        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="product-grid">
            {(newArrivals.length ? newArrivals : products.slice(0, 4)).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers */}
      <section className="page-section container">
        <div className="section-header">
          <div>
            <p className="page-eyebrow">Signature Icons</p>
            <h2 className="section-title">Best Sellers</h2>
          </div>
          <Link to="/shop?sort=rating" className="section-link">
            Top Rated <ArrowRight size={14} />
          </Link>
        </div>
        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="product-grid">
            {(bestSellers.length ? bestSellers : products.slice(0, 4)).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* App Promo Banner */}
      <section className="page-section container">
        <div
          className="card"
          style={{
            background: 'linear-gradient(120deg, #1a1715 0%, #3d1d24 100%)',
            color: '#fff',
            padding: '2.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.5rem',
            border: 'none',
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <span className="page-eyebrow" style={{ color: '#f5c976' }}>
              SHUBAMASTHU Mobile App
            </span>
            <h2 className="font-serif" style={{ margin: '0.35rem 0 0.6rem', fontSize: '1.85rem' }}>
              Shop Faster with Early Drop Access
            </h2>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.82)', fontSize: '0.95rem' }}>
              Track orders live, manage your wishlist across devices, and enjoy early access to
              new seasonal drops on iOS and Android.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap items-center">
            <span className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
              <Smartphone size={17} /> Android &amp; iOS (Expo App Included)
            </span>
          </div>
        </div>
      </section>

      {/* Trust & Service Strip */}
      <section className="page-section container" style={{ paddingTop: 0 }}>
        <div className="trust-grid">
          <div className="trust-item">
            <div className="trust-icon"><ShieldCheck size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>100% Authentic Craft</strong>
              <p className="text-xs text-muted" style={{ margin: '0.2rem 0 0' }}>
                Direct from SHUBAMASTHU studios. No third-party sellers.
              </p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><Truck size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>Fast Insured Shipping</strong>
              <p className="text-xs text-muted" style={{ margin: '0.2rem 0 0' }}>
                Free delivery above ₹1,499 across India.
              </p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><RotateCcw size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>14-Day Easy Returns</strong>
              <p className="text-xs text-muted" style={{ margin: '0.2rem 0 0' }}>
                Hassle-free doorstep pickup and quick refunds.
              </p>
            </div>
          </div>
          <div className="trust-item">
            <div className="trust-icon"><Sparkles size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.92rem' }}>Curated Quality Check</strong>
              <p className="text-xs text-muted" style={{ margin: '0.2rem 0 0' }}>
                Every garment inspected before dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
