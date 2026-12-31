import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, Copy, Scissors } from 'lucide-react';
import { formatCurrency } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import { listCoupons } from '../../../services/mockStore';
import AccountShell from '../../components/AccountShell';

const SORT_OPTIONS = [
  { id: 'trending', label: 'Trending' },
  { id: 'discount', label: 'Discount' },
  { id: 'expiring', label: 'Expiring Soon' },
  { id: 'all', label: 'All' },
];

const COUPON_IMAGES = [
  '/images/prod-women-saree.jpg',
  '/images/prod-men-kurta.jpg',
  '/images/prod-women-western.jpg',
  '/images/prod-men-blazer.jpg',
  '/images/prod-kids-festive.jpg',
  '/images/hero-festive.jpg',
];

const PAGE_SIZE = 8;

function formatExpiry(dateStr) {
  if (!dateStr) return 'Limited time';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

function getCouponCondition(c) {
  const parts = [];
  if (c.maxDiscountAmount && c.type === 'percentage') {
    parts.push(`Upto ${formatCurrency(c.maxDiscountAmount).replace('.00', '')}`);
  }
  if (c.minOrderAmount) {
    parts.push(`min. purchase of ${formatCurrency(c.minOrderAmount).replace('.00', '')}`);
  }
  if (parts.length === 0) return c.description || '';
  const text = parts.join(' on ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function getCouponHeadline(c) {
  if (c.type === 'percentage') return `Flat ${c.value}% off`;
  if (c.type === 'fixed') return `Flat ₹${c.value} off`;
  return c.title || 'Special offer';
}

function getCouponImage(code = '') {
  const hash = [...code].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return COUPON_IMAGES[hash % COUPON_IMAGES.length];
}

export default function CouponPage() {
  const { showToast } = useToast();
  const [sortBy, setSortBy] = useState('trending');
  const [page, setPage] = useState(1);

  const { data: coupons = [] } = useQuery({
    queryKey: ['coupons'],
    queryFn: listCoupons,
  });

  const sortedCoupons = useMemo(() => {
    const active = coupons.filter((c) => c.isActive !== false);
    const list = [...active];
    if (sortBy === 'discount') {
      list.sort((a, b) => {
        const aScore = a.type === 'fixed' ? a.value : a.maxDiscountAmount || a.value * 40;
        const bScore = b.type === 'fixed' ? b.value : b.maxDiscountAmount || b.value * 40;
        return bScore - aScore;
      });
    } else if (sortBy === 'expiring') {
      list.sort((a, b) => new Date(a.expiresAt || '2099-01-01') - new Date(b.expiresAt || '2099-01-01'));
    }
    return list;
  }, [coupons, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedCoupons.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = sortedCoupons.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Copied coupon code ${code}`, 'success');
    } catch {
      showToast(`Coupon code: ${code}`, 'info');
    }
  };

  return (
    <AccountShell>
      <div className="myntra-coupons-sortbar">
        <span className="myntra-coupons-sortlabel">Sort by:</span>
        <div className="myntra-coupons-pills">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={sortBy === opt.id ? 'active' : ''}
              onClick={() => {
                setSortBy(opt.id);
                setPage(1);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="myntra-subpage-card">
          <p className="text-sm text-muted" style={{ margin: 0 }}>
            No active coupons available right now. Check back soon for new offers.
          </p>
        </div>
      ) : (
        <div className="myntra-coupons-grid">
          {pageItems.map((c) => {
            const imgSrc = getCouponImage(c.code);
            const msLeft = c.expiresAt ? new Date(c.expiresAt).getTime() - Date.now() : Infinity;
            const expiringSoon = msLeft > 0 && msLeft <= 48 * 60 * 60 * 1000;

            return (
              <article key={c.code} className="myntra-coupon-card">
                <div className="myntra-coupon-thumb">
                  <img src={imgSrc} alt={c.title} />
                </div>

                <div className="myntra-coupon-tear" aria-hidden="true">
                  <Scissors size={12} />
                </div>

                <div className="myntra-coupon-body">
                  <div>
                    <strong className="myntra-coupon-title">{getCouponHeadline(c)}</strong>
                    <p className="myntra-coupon-condition">{getCouponCondition(c)}</p>
                  </div>

                  <div className="myntra-coupon-meta">
                    <div className="myntra-coupon-code-row">
                      <span>
                        Code: <strong>{c.code}</strong>
                      </span>
                      <button
                        type="button"
                        className="myntra-coupon-copy"
                        aria-label={`Copy coupon ${c.code}`}
                        onClick={() => handleCopy(c.code)}
                      >
                        <Copy size={13} />
                      </button>
                    </div>

                    <div className={`myntra-coupon-expiry ${expiringSoon ? 'is-soon' : ''}`}>
                      Expiry: <strong>{formatExpiry(c.expiresAt)}</strong>
                    </div>

                    <Link to={ROUTES.SHOP} className="myntra-coupon-link">
                      <span>View Products</span>
                      <ChevronRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {totalPages >= 1 && pageItems.length > 0 ? (
        <div className="myntra-coupons-pagination">
          <span className="myntra-coupons-pageinfo">
            Page {safePage} of {totalPages}
          </span>
          <div className="myntra-coupons-pagenums">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                className={p === safePage ? 'active' : ''}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="myntra-coupons-next"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            <span>Next</span>
            <ChevronRight size={14} />
          </button>
        </div>
      ) : null}
    </AccountShell>
  );
}
