import CustomerLayout from '../../layouts/CustomerLayout';
import AuthLayout from '../../layouts/AuthLayout';
import { ROUTES } from './routePaths';

import HomePage from '../../customer/pages/Home/HomePage';
import ShopPage from '../../customer/pages/Shop/ShopPage';
import CategoryPage from '../../customer/pages/Shop/CategoryPage';
import BrandPage from '../../customer/pages/Shop/BrandPage';
import SearchResultsPage from '../../customer/pages/Shop/SearchResultsPage';
import ProductDetailsPage from '../../customer/pages/Product/ProductDetailsPage';
import ProductReviewsPage from '../../customer/pages/Product/ProductReviewsPage';
import CartPage from '../../customer/pages/Cart/CartPage';
import WishlistPage from '../../customer/pages/Wishlist/WishlistPage';
import CheckoutPage from '../../customer/pages/Checkout/CheckoutPage';
import AddressSelectionPage from '../../customer/pages/Checkout/AddressSelectionPage';
import PaymentPage from '../../customer/pages/Checkout/PaymentPage';
import OrderConfirmationPage from '../../customer/pages/Checkout/OrderConfirmationPage';
import AccountPage from '../../customer/pages/Account/AccountPage';
import ProfilePage from '../../customer/pages/Account/ProfilePage';
import AddressBookPage from '../../customer/pages/Account/AddressBookPage';
import ChangePasswordPage from '../../customer/pages/Account/ChangePasswordPage';
import DeleteAccountPage from '../../customer/pages/Account/DeleteAccountPage';
import NotificationsPage from '../../customer/pages/Account/NotificationsPage';
import MyOrdersPage from '../../customer/pages/Orders/MyOrdersPage';
import OrderDetailsPage from '../../customer/pages/Orders/OrderDetailsPage';
import TrackOrderPage from '../../customer/pages/Orders/TrackOrderPage';
import LoginPage from '../../customer/pages/Auth/LoginPage';
import RegisterPage from '../../customer/pages/Auth/RegisterPage';
import ForgotPasswordPage from '../../customer/pages/Auth/ForgotPasswordPage';
import ResetPasswordPage from '../../customer/pages/Auth/ResetPasswordPage';
import VerifyAccountPage from '../../customer/pages/Auth/VerifyAccountPage';
import ContactPage from '../../customer/pages/Support/ContactPage';
import HelpPage from '../../customer/pages/Support/HelpPage';
import FAQPage from '../../customer/pages/Support/FAQPage';
import SupportTicketPage from '../../customer/pages/Support/SupportTicketPage';
import AboutPage from '../../customer/pages/Policies/AboutPage';
import PrivacyPolicyPage from '../../customer/pages/Policies/PrivacyPolicyPage';
import TermsPage from '../../customer/pages/Policies/TermsPage';
import ShippingPolicyPage from '../../customer/pages/Policies/ShippingPolicyPage';
import ReturnPolicyPage from '../../customer/pages/Policies/ReturnPolicyPage';
import RefundPolicyPage from '../../customer/pages/Policies/RefundPolicyPage';
import OffersPage from '../../customer/pages/Offers/OffersPage';
import CouponPage from '../../customer/pages/Offers/CouponPage';
import NotFoundPage from '../../customer/pages/Misc/NotFoundPage';
import MaintenancePage from '../../customer/pages/Misc/MaintenancePage';
import AccessDeniedPage from '../../customer/pages/Misc/AccessDeniedPage';

export const customerRoutes = [
  {
    element: <CustomerLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.SHOP, element: <ShopPage /> },
      { path: ROUTES.CATEGORY, element: <CategoryPage /> },
      { path: ROUTES.BRAND, element: <BrandPage /> },
      { path: ROUTES.SEARCH, element: <SearchResultsPage /> },
      { path: ROUTES.PRODUCT_DETAILS, element: <ProductDetailsPage /> },
      { path: ROUTES.PRODUCT_REVIEWS, element: <ProductReviewsPage /> },
      { path: ROUTES.CART, element: <CartPage /> },
      { path: ROUTES.WISHLIST, element: <WishlistPage /> },
      { path: ROUTES.CHECKOUT, element: <CheckoutPage /> },
      { path: ROUTES.CHECKOUT_ADDRESS, element: <AddressSelectionPage /> },
      { path: ROUTES.CHECKOUT_PAYMENT, element: <PaymentPage /> },
      { path: ROUTES.ORDER_CONFIRMATION, element: <OrderConfirmationPage /> },
      { path: ROUTES.ACCOUNT, element: <AccountPage /> },
      { path: ROUTES.PROFILE, element: <ProfilePage /> },
      { path: ROUTES.ADDRESS_BOOK, element: <AddressBookPage /> },
      { path: ROUTES.CHANGE_PASSWORD, element: <ChangePasswordPage /> },
      { path: ROUTES.DELETE_ACCOUNT, element: <DeleteAccountPage /> },
      { path: ROUTES.NOTIFICATIONS, element: <NotificationsPage /> },
      { path: ROUTES.MY_ORDERS, element: <MyOrdersPage /> },
      { path: ROUTES.ORDER_DETAILS, element: <OrderDetailsPage /> },
      { path: ROUTES.TRACK_ORDER, element: <TrackOrderPage /> },
      { path: ROUTES.OFFERS, element: <OffersPage /> },
      { path: ROUTES.COUPONS, element: <CouponPage /> },
      { path: ROUTES.SUPPORT.CONTACT, element: <ContactPage /> },
      { path: ROUTES.SUPPORT.HELP, element: <HelpPage /> },
      { path: ROUTES.SUPPORT.FAQ, element: <FAQPage /> },
      { path: ROUTES.SUPPORT.TICKETS, element: <SupportTicketPage /> },
      { path: ROUTES.POLICIES.ABOUT, element: <AboutPage /> },
      { path: ROUTES.POLICIES.PRIVACY, element: <PrivacyPolicyPage /> },
      { path: ROUTES.POLICIES.TERMS, element: <TermsPage /> },
      { path: ROUTES.POLICIES.SHIPPING, element: <ShippingPolicyPage /> },
      { path: ROUTES.POLICIES.RETURNS, element: <ReturnPolicyPage /> },
      { path: ROUTES.POLICIES.REFUNDS, element: <RefundPolicyPage /> },
      { path: ROUTES.MISC.MAINTENANCE, element: <MaintenancePage /> },
      { path: ROUTES.MISC.ACCESS_DENIED, element: <AccessDeniedPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.AUTH.LOGIN, element: <LoginPage /> },
      { path: ROUTES.AUTH.REGISTER, element: <RegisterPage /> },
      { path: ROUTES.AUTH.FORGOT_PASSWORD, element: <ForgotPasswordPage /> },
      { path: ROUTES.AUTH.RESET_PASSWORD, element: <ResetPasswordPage /> },
      { path: ROUTES.AUTH.VERIFY_ACCOUNT, element: <VerifyAccountPage /> },
    ],
  },
];
