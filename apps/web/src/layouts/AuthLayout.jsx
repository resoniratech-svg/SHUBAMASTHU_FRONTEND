import { Outlet, useLocation } from 'react-router-dom';
import CustomerHeader from './components/CustomerHeader';

export default function AuthLayout() {
  const { pathname } = useLocation();
  const isAdminAuth = pathname.startsWith('/admin');

  return (
    <div className="auth-page-shell">
      <CustomerHeader hideProfile hideAnnouncement />
      <main className={`auth-page-main ${isAdminAuth ? 'is-compact' : ''}`}>
        <div className={`auth-page-card ${isAdminAuth ? 'is-compact' : ''}`}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
