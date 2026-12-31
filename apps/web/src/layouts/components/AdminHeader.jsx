import { Link } from 'react-router-dom';
import { ROUTES } from '../../app/router/routePaths';

export default function AdminHeader() {
  return (
    <header className="admin-header">
      <strong>SHUBAMASTHU Admin Console</strong>
      <div className="nav-links">
        <Link to={ROUTES.HOME}>View Storefront</Link>
        <Link to={ROUTES.ADMIN.LOGIN}>Sign Out</Link>
      </div>
    </header>
  );
}
