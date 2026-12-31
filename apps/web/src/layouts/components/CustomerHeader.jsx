import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useAuth } from '../../app/providers/AuthProvider';
import { useCart } from '../../app/providers/CartProvider';
import { useWishlist } from '../../app/providers/WishlistProvider';
import { ROUTES } from '../../app/router/routePaths';
import { getMegaMenu } from '../../services/mockStore';
import CustomerNavigation from './CustomerNavigation';
import HeaderSearch from './HeaderSearch';

export default function CustomerHeader({ hideProfile = false, hideAnnouncement = false }) {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();
  const [profileOpen, setProfileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const profileRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const categories = getMegaMenu();

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const openProfileMenu = () => {
    clearHoverTimer();
    setProfileOpen(true);
  };

  const scheduleCloseProfileMenu = () => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setProfileOpen(false);
    }, 120);
  };

  useEffect(() => {
    const closeOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearHoverTimer();
      document.removeEventListener('mousedown', closeOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const firstName = user?.name ? user.name.trim().split(/\s+/)[0] : 'Customer';
  const contactLine = user?.email || (user?.phone ? user.phone.replace(/^\+91\s*/, '') : '');

  return (
    <>
      {!hideAnnouncement ? (
        <div className="announcement-bar">
          Complimentary Pan-India Shipping on orders above <strong>₹1,499</strong> &middot; Use code{' '}
          <strong>SHUBH20</strong> for 20% off
        </div>
      ) : null}
      <header className="site-header">
        <div className="container site-header-inner">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="icon-btn mobile-menu-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <Link to={ROUTES.HOME} className="brand-link" aria-label="SHUBAMASTHU Home">
              <img src="/logo.svg" alt="" width="34" height="34" style={{ borderRadius: 8 }} />
              <span>
                SHUBAMASTHU
                <small>CRAFT &amp; COUTURE</small>
              </span>
            </Link>
          </div>

          <CustomerNavigation />

          <HeaderSearch />

          <div className="header-actions">
            {!hideProfile ? (
              <div
                className={`profile-menu-wrap ${profileOpen ? 'open' : ''}`}
                ref={profileRef}
                onMouseEnter={openProfileMenu}
                onMouseLeave={scheduleCloseProfileMenu}
              >
                <button
                  type="button"
                  className="header-action-btn profile-trigger-btn"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                >
                  <User size={20} strokeWidth={1.65} />
                  <span className="action-label">Profile</span>
                </button>

                {profileOpen ? (
                  <div className="profile-dropdown" role="menu">
                    <div className="profile-dropdown-header">
                      {isAuthenticated ? (
                        <>
                          <div className="profile-user-name">Hello {firstName}</div>
                          {contactLine ? (
                            <div className="profile-user-contact">{contactLine}</div>
                          ) : null}
                        </>
                      ) : (
                        <>
                          <div className="profile-welcome-title">Welcome</div>
                          <p className="profile-welcome-sub">
                            To access account and manage orders
                          </p>
                          <Link
                            to={ROUTES.AUTH.LOGIN}
                            className="profile-login-btn"
                            onClick={() => setProfileOpen(false)}
                          >
                            LOGIN / SIGNUP
                          </Link>
                        </>
                      )}
                    </div>

                    <div className="profile-dropdown-group">
                      <Link to={ROUTES.MY_ORDERS} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Orders
                      </Link>
                      <Link to={ROUTES.WISHLIST} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Wishlist
                      </Link>
                      <Link to={ROUTES.OFFERS} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Gift Cards
                      </Link>
                      <Link to={ROUTES.SUPPORT.CONTACT} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Contact Us
                      </Link>
                    </div>

                    <div className="profile-dropdown-group">
                      <Link to={ROUTES.COUPONS} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Coupons
                      </Link>
                      <Link to={ROUTES.ADDRESS_BOOK} role="menuitem" onClick={() => setProfileOpen(false)}>
                        Saved Addresses
                      </Link>
                    </div>

                    {isAuthenticated ? (
                      <div className="profile-dropdown-group">
                        <Link to={ROUTES.PROFILE} role="menuitem" onClick={() => setProfileOpen(false)}>
                          Edit Profile
                        </Link>
                        {isAdmin ? (
                          <Link
                            to={ROUTES.ADMIN.DASHBOARD}
                            role="menuitem"
                            onClick={() => setProfileOpen(false)}
                          >
                            Admin Console
                          </Link>
                        ) : null}
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            logout();
                            setProfileOpen(false);
                            navigate(ROUTES.HOME);
                          }}
                        >
                          Logout
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}

            <Link to={ROUTES.WISHLIST} className="header-action-btn" aria-label="Wishlist">
              <span className="action-icon-wrap">
                <Heart size={20} strokeWidth={1.65} />
                {wishlistItems.length > 0 ? (
                  <span className="action-count">{wishlistItems.length}</span>
                ) : null}
              </span>
              <span className="action-label">Wishlist</span>
            </Link>

            <Link to={ROUTES.CART} className="header-action-btn" aria-label="Shopping bag">
              <span className="action-icon-wrap">
                <ShoppingBag size={20} strokeWidth={1.65} />
                {itemCount > 0 ? <span className="action-count">{itemCount}</span> : null}
              </span>
              <span className="action-label">Bag</span>
            </Link>
          </div>
        </div>
      </header>

      {drawerOpen ? (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="brand-link">SHUBAMASTHU</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.to}
                  style={{
                    padding: '0.75rem 0.5rem',
                    borderBottom: '1px solid var(--color-border)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                  }}
                  onClick={() => setDrawerOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
              <Link
                to={ROUTES.ADMIN.DASHBOARD}
                style={{ padding: '0.75rem 0.5rem', color: 'var(--color-primary)', fontWeight: 700 }}
                onClick={() => setDrawerOpen(false)}
              >
                Admin Console
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
