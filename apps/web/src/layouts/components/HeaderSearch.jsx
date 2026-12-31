import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@shubamasthu/utils';
import { listProducts } from '../../services/mockStore';

const RECENT_KEY = 'shubamasthu_recent_searches';
const POPULAR_SEARCHES = ['Silk Saree', 'Linen Kurta', 'Blazer', 'Midi Dress', 'Anarkali', 'Nehru Jacket'];

function getRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    return [];
  }
}

export default function HeaderSearch() {
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [recent, setRecent] = useState(getRecentSearches);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const clean = query.trim();
    if (!clean) {
      setResults([]);
      return undefined;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const matched = await listProducts({ q: clean });
      if (!cancelled) {
        setResults(matched.slice(0, 6));
        setActiveIndex(-1);
      }
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const submitSearch = (term) => {
    const clean = term.trim();
    if (!clean) return;
    const nextRecent = [clean, ...recent.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
    setRecent(nextRecent);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(nextRecent));
    } catch {
      // ignore storage errors
    }
    setOpen(false);
    setQuery(clean);
    navigate(`/search?q=${encodeURIComponent(clean)}`);
  };

  const handleKeyDown = (e) => {
    const count = results.length;
    if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'ArrowDown' && count > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    } else if (e.key === 'ArrowUp' && count > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? count - 1 : prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        setOpen(false);
        navigate(`/products/${results[activeIndex].id}`);
      } else {
        submitSearch(query);
      }
    }
  };

  return (
    <div
      className="header-search"
      ref={wrapRef}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <div className="header-search-box">
        <Search size={17} color="#736a61" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search sarees, kurtas, linen..."
          aria-label="Search products"
          autoComplete="off"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            aria-label="Clear search"
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', padding: 0 }}
          >
            <X size={16} color="#736a61" />
          </button>
        ) : null}
      </div>

      {open ? (
        <div className="search-suggestions" role="listbox" aria-label="Search suggestions">
          {query.trim() ? (
            <>
              <div className="search-section-label">Matching Products</div>
              {results.length === 0 ? (
                <div style={{ padding: '0.85rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                  No products matched &ldquo;{query}&rdquo;. Press Enter to search all results.
                </div>
              ) : (
                results.map((p, idx) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.id}`}
                    className={`search-suggestion-item ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setOpen(false)}
                    role="option"
                    aria-selected={idx === activeIndex}
                  >
                    <img src={p.images?.[0]} alt={p.name} className="search-suggestion-thumb" />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{p.name}</div>
                      <div className="text-xs text-muted">
                        {p.brand} &middot; {formatCurrency(p.price)}
                      </div>
                    </div>
                  </Link>
                ))
              )}
              <button
                type="button"
                className="search-suggestion-item"
                style={{ borderTop: '1px solid var(--color-border)', fontWeight: 700, color: 'var(--color-primary)' }}
                onClick={() => submitSearch(query)}
              >
                <Search size={15} /> View all results for &ldquo;{query}&rdquo;
              </button>
            </>
          ) : (
            <>
              {recent.length > 0 ? (
                <>
                  <div className="search-section-label">Recent Searches</div>
                  {recent.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="search-suggestion-item"
                      onClick={() => submitSearch(term)}
                    >
                      <Clock size={14} color="#736a61" />
                      <span>{term}</span>
                    </button>
                  ))}
                </>
              ) : null}
              <div className="search-section-label">Popular Searches</div>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="search-suggestion-item"
                  onClick={() => submitSearch(term)}
                >
                  <TrendingUp size={14} color="#8b2635" />
                  <span>{term}</span>
                </button>
              ))}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
