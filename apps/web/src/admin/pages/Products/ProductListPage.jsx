import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Search, LayoutList, Layers } from 'lucide-react';
import { formatCurrency } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import {
  deleteAdminProduct,
  getDbSnapshot,
  getSubcategoryLabel,
} from '../../../services/mockStore';

const PEOPLE_TABS = [
  { key: 'all', label: 'All Clothing' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'kids', label: 'Kids' },
];

function getAudienceBadgeClass(gender) {
  if (gender === 'men') return 'badge-teal';
  if (gender === 'women') return 'badge-primary';
  if (gender === 'kids') return 'badge-gold';
  return 'badge-neutral';
}

function ProductTable({ rows, categoryMap, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>People</th>
            <th>Category / Type</th>
            <th>SKU</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-muted" style={{ textAlign: 'center', padding: '1.5rem' }}>
                No products match this filter.
              </td>
            </tr>
          ) : (
            rows.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={p.images?.[0]} alt={p.name} className="table-thumb" />
                    <div>
                      <strong>{p.name}</strong>
                      <div className="text-xs text-muted">{p.brand}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getAudienceBadgeClass(p.gender)}`}>
                    {p.gender || 'unisex'}
                  </span>
                </td>
                <td>
                  <div style={{ fontWeight: 600, fontSize: '0.84rem' }}>
                    {categoryMap[p.categoryId] || 'Clothing'}
                  </div>
                  <div className="text-xs text-muted">
                    {p.subcategory ? getSubcategoryLabel(p.subcategory) : 'General'}
                  </div>
                </td>
                <td className="text-xs">{p.sku}</td>
                <td>
                  <strong>{formatCurrency(p.price)}</strong>
                  {p.compareAtPrice > p.price ? (
                    <div className="text-xs text-muted" style={{ textDecoration: 'line-through' }}>
                      {formatCurrency(p.compareAtPrice)}
                    </div>
                  ) : null}
                </td>
                <td>
                  <span className={`badge ${p.stock <= 5 ? 'badge-error' : 'badge-success'}`}>
                    {p.stock}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <Link to={`/admin/products/${p.id}/edit`} className="btn btn-outline btn-sm">
                      Edit
                    </Link>
                    <Link to={`/admin/products/${p.id}`} className="btn btn-outline btn-sm">
                      Details
                    </Link>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Delete ${p.name}`}
                      onClick={() => onDelete(p.id, p.name)}
                    >
                      <Trash2 size={15} color="#b91c1c" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function ProductListPage() {
  const { showToast } = useToast();
  const db = getDbSnapshot();
  const [products, setProducts] = useState(() => db.products);
  const [query, setQuery] = useState('');
  const [peopleFilter, setPeopleFilter] = useState('all');
  const [subFilter, setSubFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grouped'); // 'grouped' | 'flat'

  const categoryMap = useMemo(
    () => Object.fromEntries(db.categories.map((c) => [c.id, c.name])),
    [db.categories],
  );

  const counts = useMemo(() => {
    return {
      all: products.length,
      men: products.filter((p) => p.gender === 'men' || p.categoryId === 'cat-men').length,
      women: products.filter((p) => p.gender === 'women' || p.categoryId === 'cat-women').length,
      kids: products.filter((p) => p.gender === 'kids' || p.categoryId === 'cat-kids').length,
    };
  }, [products]);

  const availableSubs = useMemo(() => {
    const scope =
      peopleFilter === 'all'
        ? products
        : products.filter((p) => p.gender === peopleFilter || p.categoryId === `cat-${peopleFilter}`);
    return [...new Set(scope.map((p) => p.subcategory).filter(Boolean))];
  }, [products, peopleFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesPeople =
        peopleFilter === 'all' ||
        p.gender === peopleFilter ||
        p.categoryId === `cat-${peopleFilter}`;
      const matchesSub = subFilter === 'all' || p.subcategory === subFilter;
      const matchesQuery =
        !q ||
        `${p.name} ${p.sku} ${p.brand} ${p.subcategory || ''} ${p.gender || ''} ${categoryMap[p.categoryId] || ''}`
          .toLowerCase()
          .includes(q);
      return matchesPeople && matchesSub && matchesQuery;
    });
  }, [products, query, peopleFilter, subFilter, categoryMap]);

  const grouped = useMemo(() => {
    const groups = [
      {
        key: 'men',
        title: 'Men',
        badge: 'badge-teal',
        items: filtered.filter((p) => p.gender === 'men' || (!p.gender && p.categoryId === 'cat-men')),
      },
      {
        key: 'women',
        title: 'Women',
        badge: 'badge-primary',
        items: filtered.filter(
          (p) => p.gender === 'women' || (!p.gender && p.categoryId === 'cat-women'),
        ),
      },
      {
        key: 'kids',
        title: 'Kids (Boys & Girls)',
        badge: 'badge-gold',
        items: filtered.filter((p) => p.gender === 'kids' || (!p.gender && p.categoryId === 'cat-kids')),
      },
      {
        key: 'unisex',
        title: 'Unisex / Other',
        badge: 'badge-neutral',
        items: filtered.filter((p) => !['men', 'women', 'kids'].includes(p.gender)),
      },
    ];
    return groups.filter((g) => g.items.length > 0);
  }, [filtered]);

  const handleDelete = (id, name) => {
    deleteAdminProduct(id);
    setProducts(getDbSnapshot().products);
    showToast(`Deleted "${name}"`, 'info');
  };

  return (
    <div className="page-shell">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="page-eyebrow">Catalog</p>
          <h1 className="page-title" style={{ margin: 0 }}>
            Products ({filtered.length} of {products.length})
          </h1>
          <p className="page-subtitle">
            Organized by people category (Men, Women, Kids), collection, and garment type.
          </p>
        </div>
        <Link to={ROUTES.ADMIN.ADD_PRODUCT} className="btn btn-primary btn-sm">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* People Summary Cards */}
      <div className="kpi-grid">
        {PEOPLE_TABS.map((tab) => {
          const active = peopleFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              className="kpi-card"
              onClick={() => {
                setPeopleFilter(tab.key);
                setSubFilter('all');
              }}
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
                background: active ? 'var(--color-primary-light)' : '#fff',
              }}
            >
              <span className="text-xs text-muted fw-700" style={{ textTransform: 'uppercase' }}>
                {tab.label}
              </span>
              <span className="kpi-value">{counts[tab.key]}</span>
              <span className="text-xs text-primary fw-600">
                {active ? 'Showing now' : 'Click to filter →'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search, Subcategory Filter & View Mode */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap" style={{ flex: 1, minWidth: 240 }}>
          <div
            className="header-search-box"
            style={{ background: '#fff', borderColor: 'var(--color-border-strong)', maxWidth: 320, width: '100%' }}
          >
            <Search size={16} color="#736a61" />
            <input
              placeholder="Search name, SKU, type, or people..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="select"
            value={subFilter}
            onChange={(e) => setSubFilter(e.target.value)}
            aria-label="Filter by subcategory"
            style={{ minHeight: 40, width: 210 }}
          >
            <option value="all">All Garment Types</option>
            {availableSubs.map((sub) => (
              <option key={sub} value={sub}>
                {getSubcategoryLabel(sub)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'grouped' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('grouped')}
          >
            <Layers size={14} /> Grouped
          </button>
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'flat' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('flat')}
          >
            <LayoutList size={14} /> Table
          </button>
        </div>
      </div>

      {/* Grouped by People or Flat Table */}
      {viewMode === 'grouped' ? (
        grouped.length === 0 ? (
          <div className="card">
            <p className="text-muted text-sm" style={{ margin: 0 }}>
              No matching garments found. Try clearing your search or selecting &ldquo;All Clothing&rdquo;.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {grouped.map((group) => (
              <section key={group.key}>
                <div className="flex items-center gap-2 mb-2">
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                    {group.title}
                  </h2>
                  <span className={`badge ${group.badge}`}>
                    {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <ProductTable
                  rows={group.items}
                  categoryMap={categoryMap}
                  onDelete={handleDelete}
                />
              </section>
            ))}
          </div>
        )
      ) : (
        <ProductTable rows={filtered} categoryMap={categoryMap} onDelete={handleDelete} />
      )}
    </div>
  );
}
