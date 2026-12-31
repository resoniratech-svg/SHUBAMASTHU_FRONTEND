import { Link } from 'react-router-dom';
import { LayoutGrid, MapPin, Package, TicketPercent, User } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { ROUTES } from '../../../app/router/routePaths';
import AccountShell from '../../components/AccountShell';

const OVERVIEW_TILES = [
  {
    title: 'Orders',
    subtitle: 'Check your order status',
    to: ROUTES.MY_ORDERS,
    Icon: Package,
  },
  {
    title: 'Collections & Wishlist',
    subtitle: 'All your curated product collections',
    to: ROUTES.WISHLIST,
    Icon: LayoutGrid,
  },
  {
    title: 'Addresses',
    subtitle: 'Save addresses for a hassle-free checkout',
    to: ROUTES.ADDRESS_BOOK,
    Icon: MapPin,
  },
  {
    title: 'Coupons',
    subtitle: 'Manage coupons for additional discounts',
    to: ROUTES.COUPONS,
    Icon: TicketPercent,
  },
];

export default function AccountPage() {
  const { user, loginAsDemoCustomer } = useAuth();

  return (
    <AccountShell>
      <div className="myntra-overview-profile">
        <div className="myntra-overview-avatar" aria-hidden="true">
          <User size={76} strokeWidth={1.2} />
        </div>
        <div className="myntra-overview-meta">
          {user ? (
            <>
              <strong>{user.name}</strong>
              <span>{user.email || user.phone}</span>
            </>
          ) : (
            <>
              <strong>Welcome Guest</strong>
              <span>Sign in to access orders, wishlist and saved addresses.</span>
              <div className="flex gap-2 mt-2 flex-wrap">
                <Link to={ROUTES.AUTH.LOGIN} className="btn btn-primary btn-sm">
                  Login / Signup
                </Link>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={loginAsDemoCustomer}
                >
                  Demo Customer
                </button>
              </div>
            </>
          )}
        </div>
        <Link to={ROUTES.PROFILE} className="myntra-edit-profile-btn">
          EDIT PROFILE
        </Link>
      </div>

      <div className="myntra-overview-grid">
        {OVERVIEW_TILES.map((tile) => {
          const TileIcon = tile.Icon;
          return (
            <Link key={tile.title} to={tile.to} className="myntra-overview-tile">
              <TileIcon size={28} strokeWidth={1.4} className="myntra-overview-tile-icon" />
              <strong>{tile.title}</strong>
              <span>{tile.subtitle}</span>
            </Link>
          );
        })}
      </div>
    </AccountShell>
  );
}
