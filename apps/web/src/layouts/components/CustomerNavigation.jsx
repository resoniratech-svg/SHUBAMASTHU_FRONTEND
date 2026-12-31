import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { getMegaMenu } from '../../services/mockStore';

export default function CustomerNavigation() {
  const categories = getMegaMenu();
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveMenu(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = categories.find((c) => c.id === activeMenu && c.groups?.length > 0);

  return (
    <nav
      className="desktop-nav"
      aria-label="Main categories"
      onMouseLeave={() => setActiveMenu(null)}
    >
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="nav-item"
          onMouseEnter={() => setActiveMenu(cat.groups?.length ? cat.id : null)}
        >
          <NavLink
            to={cat.to}
            className="nav-trigger"
            style={cat.highlightColor ? { color: cat.highlightColor } : undefined}
            onClick={() => setActiveMenu(null)}
            aria-expanded={activeMenu === cat.id && cat.groups?.length > 0}
          >
            {cat.label}
          </NavLink>
        </div>
      ))}

      {current ? (
        <div
          className="mega-menu"
          role="region"
          aria-label={`${current.label} menu`}
          onMouseEnter={() => setActiveMenu(current.id)}
        >
          <div className="mega-menu-groups">
            {current.groups.map((group) => (
              <div key={group.title}>
                <h3 className="mega-group-title">{group.title}</h3>
                <ul className="mega-group-links">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} onClick={() => setActiveMenu(null)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Link
            to={current.promoTo}
            className="mega-promo"
            onClick={() => setActiveMenu(null)}
          >
            <img src={current.promoImage} alt={current.promoTitle} />
            <div className="mega-promo-body">
              <strong style={{ display: 'block', fontSize: '0.9rem' }}>{current.promoTitle}</strong>
              <span className="text-xs text-muted">{current.promoSubtitle}</span>
            </div>
          </Link>
        </div>
      ) : null}
    </nav>
  );
}
