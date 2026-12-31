import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import ProductCard from '../../components/common/ProductCard';
import EmptyState from '../../components/feedback/EmptyState';
import ProductGridSkeleton from '../../components/feedback/ProductGridSkeleton';
import { getSubcategoryLabel, listCategories, listProducts } from '../../services/mockStore';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: "What's New" },
  { value: 'popular', label: 'Popularity' },
  { value: 'discount', label: 'Better Discount' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
];

const DISCOUNT_OPTIONS = [10, 20, 30, 40, 50, 60];
const PAGE_SIZE = 15;

function FilterPanel({
  categories,
  categorySlug,
  facets,
  selectedBrands,
  selectedSizes,
  selectedMaterials,
  selectedOccasions,
  selectedColors,
  minDiscount,
  maxPrice,
  inStockOnly,
  onToggleMulti,
  onSetParam,
  onClearAll,
}) {
  const [brandSearchOpen, setBrandSearchOpen] = useState(false);
  const [brandSearch, setBrandSearch] = useState('');
  const [colorSearchOpen, setColorSearchOpen] = useState(false);
  const [colorSearch, setColorSearch] = useState('');

  const visibleBrands = facets.brands.filter((b) =>
    b.name.toLowerCase().includes(brandSearch.trim().toLowerCase()),
  );
  const visibleColors = facets.colors.filter((c) =>
    c.name.toLowerCase().includes(colorSearch.trim().toLowerCase()),
  );

  const hasFilters =
    selectedBrands.length > 0 ||
    selectedSizes.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedColors.length > 0 ||
    Boolean(minDiscount) ||
    Boolean(maxPrice) ||
    inStockOnly;

  return (
    <div className="myntra-cat-filters">
      <div className="myntra-cat-filter-head">
        <strong>FILTERS</strong>
        {hasFilters ? (
          <button type="button" onClick={onClearAll}>
            CLEAR ALL
          </button>
        ) : null}
      </div>

      {categories.length > 0 ? (
        <div className="myntra-cat-filter-group">
          <h4>CATEGORIES</h4>
          <div className="myntra-cat-options">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className={`myntra-cat-link-opt ${cat.slug === categorySlug ? 'active' : ''}`}
              >
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {facets.brands.length > 0 ? (
        <div className="myntra-cat-filter-group">
          <div className="myntra-cat-group-head">
            <h4>BRAND</h4>
            <button
              type="button"
              className="myntra-cat-search-toggle"
              aria-label="Search brands"
              onClick={() => setBrandSearchOpen((v) => !v)}
            >
              <Search size={13} />
            </button>
          </div>
          {brandSearchOpen ? (
            <input
              type="text"
              className="myntra-cat-mini-search"
              placeholder="Search for Brand"
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
            />
          ) : null}
          <div className="myntra-cat-options">
            {visibleBrands.map((b) => (
              <label key={b.name} className="myntra-cat-check">
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(b.name)}
                  onChange={() => onToggleMulti('brand', b.name, selectedBrands)}
                />
                <span className="opt-text">{b.name}</span>
                <small>({b.count})</small>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      <div className="myntra-cat-filter-group">
        <h4>PRICE</h4>
        <input
          type="range"
          min="1000"
          max="10000"
          step="500"
          value={maxPrice || 10000}
          onChange={(e) => onSetParam('maxPrice', e.target.value === '10000' ? '' : e.target.value)}
          className="myntra-cat-price-slider"
          aria-label="Maximum price"
        />
        <div className="myntra-cat-price-label">
          &#8377;0 &ndash; &#8377;{Number(maxPrice || 10000).toLocaleString('en-IN')}
          {!maxPrice || Number(maxPrice) >= 10000 ? '+' : ''}
        </div>
      </div>

      {facets.colors.length > 0 ? (
        <div className="myntra-cat-filter-group">
          <div className="myntra-cat-group-head">
            <h4>COLOR</h4>
            <button
              type="button"
              className="myntra-cat-search-toggle"
              aria-label="Search colors"
              onClick={() => setColorSearchOpen((v) => !v)}
            >
              <Search size={13} />
            </button>
          </div>
          {colorSearchOpen ? (
            <input
              type="text"
              className="myntra-cat-mini-search"
              placeholder="Search for Color"
              value={colorSearch}
              onChange={(e) => setColorSearch(e.target.value)}
            />
          ) : null}
          <div className="myntra-cat-options">
            {visibleColors.slice(0, 8).map((c) => (
              <label key={c.name} className="myntra-cat-check">
                <input
                  type="checkbox"
                  checked={selectedColors.includes(c.name)}
                  onChange={() => onToggleMulti('color', c.name, selectedColors)}
                />
                <span
                  className="myntra-color-swatch"
                  style={{ backgroundColor: c.hex || '#d4d5d9' }}
                  aria-hidden="true"
                />
                <span className="opt-text">{c.name}</span>
                <small>({c.count})</small>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      <div className="myntra-cat-filter-group">
        <h4>DISCOUNT RANGE</h4>
        <div className="myntra-cat-options">
          {DISCOUNT_OPTIONS.map((pct) => (
            <label key={pct} className="myntra-cat-check">
              <input
                type="radio"
                name="discount"
                checked={Number(minDiscount) === pct}
                onChange={() => onSetParam('discount', String(pct))}
              />
              <span className="opt-text">{pct}% and above</span>
            </label>
          ))}
        </div>
      </div>

      <div className="myntra-cat-filter-group">
        <label className="myntra-cat-check">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onSetParam('inStock', e.target.checked ? '1' : '')}
          />
          <span className="opt-text">Exclude out of stock</span>
        </label>
      </div>
    </div>
  );
}

export default function CatalogView({ categorySlug, brandFilter, titleOverride, subtitleOverride }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openTray, setOpenTray] = useState(null); // 'size' | 'material' | 'occasion' | null
  const [page, setPage] = useState(1);

  const q = searchParams.get('q') || '';
  const sub = searchParams.get('sub') || '';
  const sort = searchParams.get('sort') || 'recommended';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minDiscount = searchParams.get('discount') || '';
  const inStockOnly = searchParams.get('inStock') === '1';

  const selectedBrands = searchParams.getAll('brand');
  const selectedSizes = searchParams.getAll('size');
  const selectedMaterials = searchParams.getAll('material');
  const selectedOccasions = searchParams.getAll('occasion');
  const selectedColors = searchParams.getAll('color');

  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: listCategories });
  const { data: allForFacets = [] } = useQuery({
    queryKey: ['products', 'facets', categorySlug || 'all'],
    queryFn: () => listProducts({ category: categorySlug }),
  });

  const filterParams = {
    category: categorySlug,
    sub,
    brand: brandFilter,
    brands: selectedBrands,
    sizes: selectedSizes,
    materials: selectedMaterials,
    occasions: selectedOccasions,
    maxPrice,
    minDiscount,
    inStockOnly,
    q,
    sort,
  };

  const { data: rawProducts = [], isLoading } = useQuery({
    queryKey: ['products', 'list', filterParams],
    queryFn: () => listProducts(filterParams),
  });

  const products = useMemo(() => {
    if (selectedColors.length === 0) return rawProducts;
    return rawProducts.filter((p) =>
      (p.colors || []).some((c) => selectedColors.includes(c.name)),
    );
  }, [rawProducts, selectedColors]);

  const facets = useMemo(() => {
    const brandMap = new Map();
    const colorMap = new Map();
    const sizeSet = new Set();
    const matSet = new Set();
    const occSet = new Set();

    allForFacets.forEach((p) => {
      if (p.brand) brandMap.set(p.brand, (brandMap.get(p.brand) || 0) + 1);
      (p.sizes || []).forEach((s) => sizeSet.add(s));
      if (p.material) matSet.add(p.material);
      if (p.occasion) occSet.add(p.occasion);
      (p.colors || []).forEach((c) => {
        if (!c?.name) return;
        const prev = colorMap.get(c.name);
        colorMap.set(c.name, { name: c.name, hex: c.hex, count: (prev?.count || 0) + 1 });
      });
    });

    return {
      brands: [...brandMap.entries()].map(([name, count]) => ({ name, count })),
      colors: [...colorMap.values()],
      sizes: [...sizeSet],
      materials: [...matSet],
      occasions: [...occSet],
    };
  }, [allForFacets]);

  const activeCategory = categories.find((c) => c.slug === categorySlug);
  const title =
    titleOverride ||
    (q
      ? `Search results for "${q}"`
      : activeCategory
        ? activeCategory.name
        : brandFilter
          ? brandFilter
          : 'All Collections');
  const subtitle =
    subtitleOverride ||
    activeCategory?.description ||
    'Curated single-seller Indian clothing, handloom sarees, tailored menswear, and organic kids apparel designed in India.';

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageProducts = products.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const priceListProducts = products.slice(0, 10);

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) next.delete(key);
    else next.set(key, value);
    setPage(1);
    setSearchParams(next);
  };

  const toggleMulti = (key, value, currentValues) => {
    const next = new URLSearchParams(searchParams);
    const updated = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    next.delete(key);
    updated.forEach((v) => next.append(key, v));
    setPage(1);
    setSearchParams(next);
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    setPage(1);
    setSearchParams(next);
  };

  const appliedChips = [
    ...(sub ? [{ key: 'sub', label: `Type: ${getSubcategoryLabel(sub)}` }] : []),
    ...selectedBrands.map((v) => ({ key: 'brand', label: v, value: v, multi: true, list: selectedBrands })),
    ...selectedColors.map((v) => ({ key: 'color', label: v, value: v, multi: true, list: selectedColors })),
    ...selectedSizes.map((v) => ({ key: 'size', label: `Size: ${v}`, value: v, multi: true, list: selectedSizes })),
    ...selectedMaterials.map((v) => ({ key: 'material', label: v, value: v, multi: true, list: selectedMaterials })),
    ...selectedOccasions.map((v) => ({ key: 'occasion', label: v, value: v, multi: true, list: selectedOccasions })),
    ...(maxPrice ? [{ key: 'maxPrice', label: `Under ₹${Number(maxPrice).toLocaleString('en-IN')}` }] : []),
    ...(minDiscount ? [{ key: 'discount', label: `${minDiscount}%+ Off` }] : []),
    ...(inStockOnly ? [{ key: 'inStock', label: 'In Stock Only' }] : []),
  ];

  const filterProps = {
    categories,
    categorySlug,
    facets,
    selectedBrands,
    selectedSizes,
    selectedMaterials,
    selectedOccasions,
    selectedColors,
    minDiscount,
    maxPrice,
    inStockOnly,
    onToggleMulti: toggleMulti,
    onSetParam: setParam,
    onClearAll: clearAll,
  };

  const activeTrayItems =
    openTray === 'size'
      ? { key: 'size', values: facets.sizes, selected: selectedSizes }
      : openTray === 'material'
        ? { key: 'material', values: facets.materials, selected: selectedMaterials }
        : openTray === 'occasion'
          ? { key: 'occasion', values: facets.occasions, selected: selectedOccasions }
          : null;

  return (
    <div className="myntra-white-page">
      <div className="myntra-cat-top">
        <nav className="myntra-cat-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Clothing</Link>
          <span>/</span>
          <strong>{title}</strong>
        </nav>
        <h1 className="myntra-cat-title">
          <strong>{title}</strong>
          <span>- {products.length} {products.length === 1 ? 'item' : 'items'}</span>
        </h1>
      </div>

      <div className="mobile-filter-bar myntra-cat-mobile-bar">
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setMobileDrawerOpen(true)}>
          <SlidersHorizontal size={15} /> Filters ({appliedChips.length})
        </button>
        <select
          className="select"
          value={sort}
          onChange={(e) => setParam('sort', e.target.value)}
          aria-label="Sort products"
          style={{ minHeight: 34, width: 'auto', flex: 1 }}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="myntra-cat-layout">
        <aside className="myntra-cat-sidebar" aria-label="Product filters">
          <FilterPanel {...filterProps} />
        </aside>

        <div className="myntra-cat-main">
          <div className="myntra-cat-toolbar">
            <div className="myntra-cat-tray-triggers">
              {[
                { id: 'occasion', label: 'Occasion', count: facets.occasions.length },
                { id: 'material', label: 'Material', count: facets.materials.length },
                { id: 'size', label: 'Size', count: facets.sizes.length },
              ]
                .filter((t) => t.count > 0)
                .map((tray) => (
                  <button
                    key={tray.id}
                    type="button"
                    className={openTray === tray.id ? 'active' : ''}
                    onClick={() => setOpenTray((cur) => (cur === tray.id ? null : tray.id))}
                  >
                    <span>{tray.label}</span>
                    <ChevronDown
                      size={14}
                      style={{
                        transform: openTray === tray.id ? 'rotate(180deg)' : 'none',
                        transition: 'transform 140ms ease',
                      }}
                    />
                  </button>
                ))}
            </div>

            <div className="myntra-cat-sort-box">
              <span>Sort by :</span>
              <select
                value={sort}
                aria-label="Sort products"
                onChange={(e) => setParam('sort', e.target.value)}
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeTrayItems ? (
            <div className="myntra-cat-tray">
              {activeTrayItems.values.map((val) => (
                <label key={val} className="myntra-cat-check">
                  <input
                    type="checkbox"
                    checked={activeTrayItems.selected.includes(val)}
                    onChange={() =>
                      toggleMulti(activeTrayItems.key, val, activeTrayItems.selected)
                    }
                  />
                  <span className="opt-text">{val}</span>
                </label>
              ))}
            </div>
          ) : null}

          {appliedChips.length > 0 ? (
            <div className="myntra-cat-applied">
              {appliedChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.label}`}
                  type="button"
                  className="myntra-cat-chip"
                  onClick={() =>
                    chip.multi
                      ? toggleMulti(chip.key, chip.value, chip.list)
                      : setParam(chip.key, '')
                  }
                >
                  <span>{chip.label}</span>
                  <X size={12} />
                </button>
              ))}
            </div>
          ) : null}

          <div className="myntra-cat-grid-wrap">
            {isLoading ? (
              <ProductGridSkeleton count={10} />
            ) : pageProducts.length === 0 ? (
              <EmptyState
                icon={<ShoppingBag size={26} />}
                title="No matching styles found"
                description="Try clearing a few filters or exploring another category to discover our full collection."
                actionLabel="Clear All Filters"
                onAction={clearAll}
              />
            ) : (
              <div className="myntra-catalog-grid">
                {pageProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>

          {pageProducts.length > 0 ? (
            <div className="myntra-cat-pagination">
              <button
                type="button"
                className="myntra-cat-page-link"
                disabled={safePage === 1}
                onClick={() => setPage(1)}
              >
                <ChevronsLeft size={14} /> Page 1
              </button>
              <button
                type="button"
                className="myntra-cat-page-btn"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={14} /> Previous
              </button>
              <span className="myntra-cat-page-info">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                className="myntra-cat-page-btn"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {priceListProducts.length > 0 ? (
        <section className="myntra-cat-seo">
          <div className="myntra-cat-seo-inner">
            <div>
              <h2>BUY {title.toUpperCase()}</h2>
              <p>{subtitle}</p>
              <p>
                Discover breathable natural fabrics, handwoven textures, and contemporary Indian
                silhouettes curated directly by SHUBAMASTHU. Pair everyday essentials with festive
                statements and enjoy complimentary insured pan-India shipping above &#8377;1,499 and
                14-day easy returns.
              </p>
            </div>
            <div>
              <h2>{title.toUpperCase()} PRICE LIST</h2>
              <table className="myntra-cat-pricelist">
                <thead>
                  <tr>
                    <th>{title}</th>
                    <th>PRICE (RS)</th>
                  </tr>
                </thead>
                <tbody>
                  {priceListProducts.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <Link to={`/products/${item.id}`}>{item.name}</Link>
                      </td>
                      <td>Rs. {Math.round(item.price).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {mobileDrawerOpen ? (
        <div className="drawer-backdrop" onClick={() => setMobileDrawerOpen(false)}>
          <div className="drawer-panel right" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <strong>Filter Products</strong>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            <FilterPanel {...filterProps} />
            <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => setMobileDrawerOpen(false)}
              >
                Show {products.length} Results
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
