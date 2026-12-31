import { Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../app/router/routePaths';
import CheckoutHeader from './components/CheckoutHeader';
import CustomerFooter from './components/CustomerFooter';
import CustomerHeader from './components/CustomerHeader';
import MobileNavigation from './components/MobileNavigation';

export default function CustomerLayout() {
  const { pathname } = useLocation();
  const isCartPage = pathname === ROUTES.CART;
  const isCheckoutPage = pathname.startsWith('/checkout');
  const isMinimalHeader = isCartPage || isCheckoutPage;
  const checkoutStep = pathname.startsWith('/checkout/payment')
    ? 'payment'
    : isCheckoutPage
      ? 'address'
      : 'bag';

  return (
    <div className="app-shell">
      {isMinimalHeader ? <CheckoutHeader activeStep={checkoutStep} /> : <CustomerHeader />}
      <main className={`site-main ${isCartPage ? 'site-main-white' : ''}`}>
        <Outlet />
      </main>
      {!isMinimalHeader ? <CustomerFooter /> : null}
      {!isMinimalHeader ? <MobileNavigation /> : null}
    </div>
  );
}
