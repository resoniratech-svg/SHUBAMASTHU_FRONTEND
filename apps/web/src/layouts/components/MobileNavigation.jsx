import { NavLink } from 'react-router-dom';
import { Home, Grid, Heart, ShoppingBag, User } from 'lucide-react';
import { ROUTES } from '../../app/router/routePaths';
import { useCart } from '../../app/providers/CartProvider';

export default function MobileNavigation() {
  const { itemCount } = useCart();

  return (
    <nav className="mobile-nav" aria-label="Mobile bottom navigation">
      <NavLink to={ROUTES.HOME} end>
        <Home size={19} />
        <span>Home</span>
      </NavLink>
      <NavLink to={ROUTES.SHOP}>
        <Grid size={19} />
        <span>Shop</span>
      </NavLink>
      <NavLink to={ROUTES.WISHLIST}>
        <Heart size={19} />
        <span>Wishlist</span>
      </NavLink>
      <NavLink to={ROUTES.CART} style={{ position: 'relative' }}>
        <ShoppingBag size={19} />
        <span>Bag{itemCount > 0 ? ` (${itemCount})` : ''}</span>
      </NavLink>
      <NavLink to={ROUTES.ACCOUNT}>
        <User size={19} />
        <span>Account</span>
      </NavLink>
    </nav>
  );
}
