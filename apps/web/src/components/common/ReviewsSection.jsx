import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { Star, ThumbsUp, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useToast } from '../../app/providers/ToastProvider';
import {
  addProductReview,
  hasUserPurchasedProduct,
  markReviewHelpful,
} from '../../services/mockStore';
import Modal from './Modal';

const FIT_LABELS = {
  runs_small: 'Runs Small',
  true_to_size: 'Just Right',
  runs_large: 'Runs Large',
};

function formatCompactCount(n) {
  if (!n) return '0';
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

function getBarColor(star) {
  if (star >= 4) return '#1e5f5c';
  if (star === 3) return '#67a39e';
  if (star === 2) return '#c98a2c';
  return '#d66863';
}

function getPillColor(star) {
  if (star >= 4) return '#1e5f5c';
  if (star === 3) return '#c98a2c';
  return '#b91c1c';
}

export default function ReviewsSection({ product, reviews = [], variant = 'full' }) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { showToast } = useToast();
  const isInline = variant === 'inline';
  const canReview = hasUserPurchasedProduct(user?.id, product?.id);

  const [starFilter, setStarFilter] = useState(0);
  const [sortBy, setSortBy] = useState('recent');
  const [writeOpen, setWriteOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [form, setForm] = useState({
    author: '',
    rating: 5,
    fit: 'true_to_size',
    title: '',
    comment: '',
  });
  const [hoverStar, setHoverStar] = useState(0);

  const stats = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    const fitCounts = { runs_small: 0, true_to_size: 0, runs_large: 0 };
    for (const r of reviews) {
      const s = Math.min(5, Math.max(1, Number(r.rating) || 5));
      counts[s] += 1;
      const fk = r.fit || 'true_to_size';
      if (fitCounts[fk] !== undefined) fitCounts[fk] += 1;
    }
    const avg = reviews.length
      ? reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length
      : product?.rating || 0;

    // Display buyer total (respects seeded product.reviewCount if larger than written reviews)
    const buyerCount = Math.max(product?.reviewCount || 0, reviews.length);
    const fitJustRightPct = reviews.length
      ? Math.round((fitCounts.true_to_size / reviews.length) * 100)
      : 82;
    const lengthJustRightPct = reviews.length
      ? Math.min(96, Math.max(70, fitJustRightPct + (fitJustRightPct > 50 ? 4 : 0)))
      : 84;

    return {
      counts,
      fitCounts,
      avg: Math.round(avg * 10) / 10,
      writtenTotal: reviews.length,
      buyerCount,
      fitJustRightPct,
      lengthJustRightPct,
    };
  }, [reviews, product?.rating, product?.reviewCount]);

  const displayed = useMemo(() => {
    let list = starFilter > 0 ? reviews.filter((r) => Number(r.rating) === starFilter) : [...reviews];
    if (sortBy === 'highest') list.sort((a, b) => Number(b.rating) - Number(a.rating));
    else if (sortBy === 'lowest') list.sort((a, b) => Number(a.rating) - Number(b.rating));
    else if (sortBy === 'helpful') list.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return isInline ? list.slice(0, 3) : list;
  }, [reviews, starFilter, sortBy, isInline]);

  const refreshAll = () => {
    queryClient.invalidateQueries({ queryKey: ['reviews', product.id] });
    queryClient.invalidateQueries({ queryKey: ['product', product.id] });
    queryClient.invalidateQueries({ queryKey: ['products'] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canReview) {
      showToast('Only customers who have purchased and received this product can review it.', 'error');
      return;
    }
    if (!form.title.trim() || !form.comment.trim()) return;
    await addProductReview(product.id, {
      ...form,
      author: form.author.trim() || user?.name || 'Verified Buyer',
    });
    setForm({ author: '', rating: 5, fit: 'true_to_size', title: '', comment: '' });
    setWriteOpen(false);
    refreshAll();
    showToast('Review posted! Product rating updated.', 'success');
  };

  const handleHelpful = (id) => {
    markReviewHelpful(id);
    refreshAll();
  };

  const ReviewFormFields = (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div>
        <div className="text-xs fw-600 text-muted mb-1">Your Rating</div>
        <div className="flex gap-1" role="radiogroup" aria-label="Select star rating">
          {[1, 2, 3, 4, 5].map((star) => {
            const filled = star <= (hoverStar || form.rating);
            return (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverStar(star)}
                onMouseLeave={() => setHoverStar(0)}
                onClick={() => setForm({ ...form, rating: star })}
                aria-label={`${star} star`}
                aria-checked={form.rating === star}
                role="radio"
                style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 2 }}
              >
                <Star size={24} fill={filled ? '#c98a2c' : 'none'} color={filled ? '#c98a2c' : '#cfc4b7'} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="field">
          <label htmlFor="rev-name">Your Name</label>
          <input
            id="rev-name"
            className="input"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            placeholder="Optional"
          />
        </div>
        <div className="field">
          <label htmlFor="rev-fit">How did it fit?</label>
          <select
            id="rev-fit"
            className="select"
            value={form.fit}
            onChange={(e) => setForm({ ...form, fit: e.target.value })}
          >
            <option value="runs_small">Runs Small</option>
            <option value="true_to_size">Just Right</option>
            <option value="runs_large">Runs Large</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="rev-title">Headline</label>
        <input
          id="rev-title"
          className="input"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Summarize fabric, colour, or fit"
        />
      </div>
      <div className="field">
        <label htmlFor="rev-comment">Review</label>
        <textarea
          id="rev-comment"
          className="textarea"
          required
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          placeholder="Share details that help fellow shoppers..."
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Submit Review
      </button>
    </form>
  );

  // -------------------------------------------------------------------------
  // Inline Right-Column PDP Layout (mirrors reference screenshot cleanly)
  // -------------------------------------------------------------------------
  if (isInline) {
    return (
      <div className="inline-ratings-section" aria-label="Customer ratings and reviews">
        <div className="flex items-center justify-between gap-2">
          <h2 className="inline-section-heading">
            RATINGS <Star size={16} color="#1a1715" />
          </h2>
          {canReview ? (
            <button
              type="button"
              className="inline-text-link flex items-center gap-1"
              onClick={() => setWriteOpen(true)}
            >
              <MessageSquarePlus size={14} /> Write a Review
            </button>
          ) : null}
        </div>

        <div className="ratings-summary-row">
          <div className="ratings-big-score">
            <div className="ratings-score-value">
              <span>{stats.avg ? stats.avg.toFixed(1) : '—'}</span>
              <Star size={24} fill="#1e5f5c" color="#1e5f5c" />
            </div>
            <span className="text-xs text-muted">
              {formatCompactCount(stats.buyerCount)} Verified Buyers
            </span>
          </div>

          <div className="ratings-hist">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = stats.counts[star];
              const pct = stats.writtenTotal ? Math.round((count / stats.writtenTotal) * 100) : 0;
              return (
                <button
                  key={star}
                  type="button"
                  className={`ratings-hist-row ${starFilter === star ? 'active' : ''}`}
                  onClick={() => setStarFilter(starFilter === star ? 0 : star)}
                  aria-label={`Filter by ${star} star reviews`}
                >
                  <span style={{ minWidth: 22, textAlign: 'left', fontWeight: 600 }}>{star}★</span>
                  <div className="ratings-hist-track">
                    <div
                      className="ratings-hist-fill"
                      style={{ width: `${pct}%`, background: getBarColor(star) }}
                    />
                  </div>
                  <span style={{ minWidth: 20, textAlign: 'right' }}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="wcs-block">
          <h3 className="inline-section-heading">WHAT CUSTOMERS SAID</h3>

          <div className="wcs-row">
            <span className="text-xs text-muted">Length</span>
            <div className="wcs-bar-line">
              <div className="wcs-track">
                <div className="wcs-fill" style={{ width: `${stats.lengthJustRightPct}%` }} />
              </div>
              <strong style={{ fontSize: '0.84rem' }}>Just Right ({stats.lengthJustRightPct}%)</strong>
            </div>
          </div>

          <div className="wcs-row">
            <span className="text-xs text-muted">Fit</span>
            <div className="wcs-bar-line">
              <div className="wcs-track">
                <div className="wcs-fill" style={{ width: `${stats.fitJustRightPct}%` }} />
              </div>
              <strong style={{ fontSize: '0.84rem' }}>Just Right ({stats.fitJustRightPct}%)</strong>
            </div>
          </div>

          <button
            type="button"
            className="inline-text-link"
            onClick={() => setDetailsOpen(true)}
          >
            View Details
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800 }}>
              Customer Reviews ({stats.writtenTotal})
            </h3>
            {starFilter > 0 ? (
              <button
                type="button"
                className="inline-text-link"
                onClick={() => setStarFilter(0)}
              >
                Show all ({stats.writtenTotal})
              </button>
            ) : null}
          </div>

          {displayed.length === 0 ? (
            <p className="text-sm text-muted" style={{ margin: '0.5rem 0' }}>
              {starFilter > 0
                ? `No ${starFilter}★ reviews yet.`
                : 'No written reviews yet. Be the first to review!'}
            </p>
          ) : (
            displayed.map((rev) => (
              <div key={rev.id} className="inline-review-item">
                <div className="inline-review-body">
                  <span
                    className="inline-star-pill"
                    style={{ background: getPillColor(Number(rev.rating)) }}
                  >
                    {rev.rating}★
                  </span>
                  <span>
                    <strong style={{ color: 'var(--color-text)' }}>{rev.title}</strong>
                    {' — '}
                    {rev.comment}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted" style={{ paddingLeft: '2.25rem' }}>
                  <span>
                    {rev.author} | {rev.createdAt}
                    {rev.fit ? ` · ${FIT_LABELS[rev.fit] || rev.fit}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleHelpful(rev.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--color-text-muted)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: 0,
                    }}
                  >
                    <ThumbsUp size={12} /> {rev.helpfulCount || 0}
                  </button>
                </div>
              </div>
            ))
          )}

          <div className="flex items-center justify-between flex-wrap gap-3 mt-3">
            <Link to={`/products/${product.id}/reviews`} className="inline-text-link">
              View all {stats.writtenTotal} reviews &rarr;
            </Link>
            {canReview ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setWriteOpen(true)}
              >
                Rate this product
              </button>
            ) : null}
          </div>
        </div>

        <Modal open={detailsOpen} title="Customer Fit Breakdown" onClose={() => setDetailsOpen(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {Object.entries(FIT_LABELS).map(([key, label]) => {
              const c = stats.fitCounts[key];
              const pct = stats.writtenTotal ? Math.round((c / stats.writtenTotal) * 100) : 0;
              return (
                <div key={key}>
                  <div className="flex justify-between text-sm mb-1">
                    <strong>{label}</strong>
                    <span className="text-muted">{pct}% ({c})</span>
                  </div>
                  <div className="wcs-track" style={{ width: '100%', height: 6 }}>
                    <div className="wcs-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Modal>

        {canReview ? (
          <Modal open={writeOpen} title={`Review ${product.name}`} onClose={() => setWriteOpen(false)}>
            {ReviewFormFields}
          </Modal>
        ) : null}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // Full Dedicated Reviews Page (/products/:productId/reviews)
  // -------------------------------------------------------------------------
  return (
    <section aria-label="All customer ratings and reviews">
      <div className="card mb-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
        <div className="ratings-big-score" style={{ alignItems: 'center', textAlign: 'center' }}>
          <div className="ratings-score-value">
            <span>{stats.avg ? stats.avg.toFixed(1) : '—'}</span>
            <Star size={26} fill="#1e5f5c" color="#1e5f5c" />
          </div>
          <div className="text-sm text-muted">
            {formatCompactCount(stats.buyerCount)} Verified Buyers
          </div>
        </div>

        <div className="ratings-hist">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats.counts[star];
            const pct = stats.writtenTotal ? Math.round((count / stats.writtenTotal) * 100) : 0;
            return (
              <button
                key={star}
                type="button"
                className={`ratings-hist-row ${starFilter === star ? 'active' : ''}`}
                onClick={() => setStarFilter(starFilter === star ? 0 : star)}
              >
                <span style={{ minWidth: 26, fontWeight: 700, textAlign: 'left' }}>{star}★</span>
                <div className="ratings-hist-track">
                  <div className="ratings-hist-fill" style={{ width: `${pct}%`, background: getBarColor(star) }} />
                </div>
                <span style={{ minWidth: 24, textAlign: 'right' }}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="wcs-block">
          <div className="text-xs fw-700" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Customer Fit Feedback
          </div>
          {Object.entries(FIT_LABELS).map(([key, label]) => {
            const c = stats.fitCounts[key];
            const pct = stats.writtenTotal ? Math.round((c / stats.writtenTotal) * 100) : 0;
            return (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{label}</span>
                  <span className="text-muted">{pct}%</span>
                </div>
                <div className="wcs-track" style={{ width: '100%' }}>
                  <div className="wcs-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
        <div className="flex flex-wrap gap-2">
          {[0, 5, 4, 3, 2, 1].map((st) => (
            <button
              key={st}
              type="button"
              className="filter-chip"
              style={
                starFilter === st
                  ? { background: 'var(--color-primary)', color: '#fff', borderColor: 'var(--color-primary)' }
                  : undefined
              }
              onClick={() => setStarFilter(st)}
            >
              {st === 0 ? 'All Ratings' : `${st} ★`}
            </button>
          ))}
        </div>

        <select
          className="select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort reviews"
          style={{ minHeight: 34, width: 170 }}
        >
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
          <option value="highest">Highest Rated</option>
          <option value="lowest">Lowest Rated</option>
        </select>
      </div>

      <div className={canReview ? 'editorial-grid' : ''}>
        <div className="card">
          {displayed.length === 0 ? (
            <p className="text-muted text-sm" style={{ margin: 0 }}>
              {starFilter > 0 ? `No ${starFilter}-star reviews yet.` : 'No written reviews yet.'}
            </p>
          ) : (
            displayed.map((rev) => (
              <div key={rev.id} className="inline-review-item">
                <div className="inline-review-body">
                  <span className="inline-star-pill" style={{ background: getPillColor(Number(rev.rating)) }}>
                    {rev.rating}★
                  </span>
                  <span>
                    <strong style={{ color: 'var(--color-text)' }}>{rev.title}</strong>
                    {' — '}
                    {rev.comment}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted" style={{ paddingLeft: '2.25rem' }}>
                  <span className="flex items-center gap-1">
                    {rev.author} | {rev.createdAt}
                    {rev.verified ? (
                      <>
                        {' '}&middot; <CheckCircle2 size={12} color="#15803d" /> Verified
                      </>
                    ) : null}
                    {rev.fit ? ` · ${FIT_LABELS[rev.fit] || rev.fit}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleHelpful(rev.id)}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--color-text-muted)',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: 0,
                    }}
                  >
                    <ThumbsUp size={12} /> Helpful ({rev.helpfulCount || 0})
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {canReview ? (
          <div className="card" style={{ alignSelf: 'start' }}>
            <h3 style={{ margin: '0 0 0.85rem', fontSize: '1.05rem' }}>Write a Review</h3>
            {ReviewFormFields}
          </div>
        ) : null}
      </div>
    </section>
  );
}
