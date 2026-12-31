import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ExternalLink, LogOut } from 'lucide-react';
import { useAuth } from '../app/providers/AuthProvider';
import { ROUTES } from '../app/router/routePaths';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './components/AdminSidebar';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <AdminSidebar />
      </aside>

      <div className="admin-content">
        <header className="admin-header">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="icon-btn admin-mobile-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin menu"
            >
              <Menu size={20} />
            </button>
            <div>
              <strong style={{ fontSize: '0.95rem' }}>SHUBAMASTHU Admin</strong>
              <span className="text-xs text-muted" style={{ display: 'block' }}>
                {user?.name || 'Admin'} &middot; Demo Mode
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link to={ROUTES.HOME} className="btn btn-outline btn-sm">
              <ExternalLink size={14} /> View Store
            </Link>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                logout();
                navigate(ROUTES.ADMIN.LOGIN);
              }}
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </header>

        <main className="admin-main">
          <Outlet />
        </main>
      </div>

      {drawerOpen ? (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div
            className="drawer-panel"
            style={{ background: '#1a1715', color: '#e9e2d8' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs fw-700" style={{ color: '#f5c976' }}>MENU</span>
              <button
                type="button"
                className="icon-btn"
                style={{ color: '#fff' }}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close admin menu"
              >
                <X size={20} />
              </button>
            </div>
            <AdminSidebar onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
