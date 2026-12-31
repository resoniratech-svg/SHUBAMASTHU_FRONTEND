import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../app/router/routePaths';

export default function AccountSidebar() {
  return (
    <aside className="myntra-account-sidebar" aria-label="Account navigation">
      <div className="myntra-sidebar-group">
        <NavLink to={ROUTES.ACCOUNT} end>
          Overview
        </NavLink>
      </div>

      <div className="myntra-sidebar-group">
        <div className="myntra-sidebar-heading">ORDERS</div>
        <NavLink to={ROUTES.MY_ORDERS}>Orders &amp; Returns</NavLink>
      </div>

      <div className="myntra-sidebar-group">
        <div className="myntra-sidebar-heading">CREDITS</div>
        <NavLink to={ROUTES.COUPONS}>Coupons</NavLink>
      </div>

      <div className="myntra-sidebar-group">
        <div className="myntra-sidebar-heading">ACCOUNT</div>
        <NavLink to={ROUTES.PROFILE}>Profile</NavLink>
        <NavLink to={ROUTES.ADDRESS_BOOK}>Addresses</NavLink>
        <NavLink to={ROUTES.DELETE_ACCOUNT}>Delete Account</NavLink>
      </div>

      <div className="myntra-sidebar-group">
        <div className="myntra-sidebar-heading">LEGAL</div>
        <NavLink to={ROUTES.POLICIES.TERMS}>Terms of Use</NavLink>
        <NavLink to={ROUTES.POLICIES.PRIVACY}>Privacy Center</NavLink>
      </div>
    </aside>
  );
}
