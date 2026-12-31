import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../../app/providers/ToastProvider';
import { deleteReview, getDbSnapshot } from '../../../services/mockStore';

const FIT_LABELS = {
  runs_small: 'Runs Small',
  true_to_size: 'True to Size',
  runs_large: 'Runs Large',
};

export default function ReviewsManagementPage() {
  const { showToast } = useToast();
  const db = getDbSnapshot();
  const [reviews, setReviews] = useState(() => db.reviews);
  const [starFilter, setStarFilter] = useState('all');

  const productMap = Object.fromEntries(db.products.map((p) => [p.id, p.name]));
  const filtered =
    starFilter === 'all' ? reviews : reviews.filter((r) => String(r.rating) === starFilter);

  return (
    <div className="page-shell">
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Moderation</p>
          <h1 className="page-title" style={{ margin: 0 }}>Customer Reviews ({filtered.length})</h1>
        </div>
        <select
          className="select"
          value={starFilter}
          onChange={(e) => setStarFilter(e.target.value)}
          aria-label="Filter reviews by rating"
          style={{ minHeight: 36, width: 160 }}
        >
          <option value="all">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Author</th>
              <th>Rating</th>
              <th>Fit</th>
              <th>Review</th>
              <th>Helpful</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>
                  <Link to={`/products/${r.productId}`} className="text-primary fw-600">
                    {productMap[r.productId] || r.productId}
                  </Link>
                </td>
                <td><strong>{r.author}</strong></td>
                <td><span className={`badge ${r.rating >= 4 ? 'badge-success' : r.rating === 3 ? 'badge-gold' : 'badge-error'}`}>{r.rating} ★</span></td>
                <td className="text-xs">{FIT_LABELS[r.fit] || 'True to Size'}</td>
                <td>
                  <strong>{r.title}</strong>
                  <div className="text-xs text-muted">{r.comment}</div>
                </td>
                <td>{r.helpfulCount || 0}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setReviews(deleteReview(r.id));
                      showToast('Review removed and product rating updated', 'info');
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
