export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="product-grid" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="product-card" style={{ paddingBottom: '0.85rem' }}>
          <div className="skeleton" style={{ aspectRatio: '3 / 4', borderRadius: 0 }} />
          <div style={{ padding: '0.85rem 0.85rem 0' }}>
            <div className="skeleton" style={{ height: 12, width: '48%', marginBottom: 8 }} />
            <div className="skeleton" style={{ height: 14, width: '88%', marginBottom: 10 }} />
            <div className="skeleton" style={{ height: 16, width: '60%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
