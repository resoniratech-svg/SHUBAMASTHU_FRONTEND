import AdminLayout from '../../layouts/AdminLayout';
import AuthLayout from '../../layouts/AuthLayout';
import { AdminRoute } from './routeGuards';
import { ROUTES } from './routePaths';

import AdminLoginPage from '../../admin/pages/Auth/AdminLoginPage';
import AdminForgotPasswordPage from '../../admin/pages/Auth/AdminForgotPasswordPage';
import DashboardPage from '../../admin/pages/Dashboard/DashboardPage';
import ProductListPage from '../../admin/pages/Products/ProductListPage';
import AddProductPage from '../../admin/pages/Products/AddProductPage';
import EditProductPage from '../../admin/pages/Products/EditProductPage';
import AdminProductDetailsPage from '../../admin/pages/Products/ProductDetailsPage';
import ProductVariantsPage from '../../admin/pages/Products/ProductVariantsPage';
import CategoryListPage from '../../admin/pages/Categories/CategoryListPage';
import ManageCategoriesPage from '../../admin/pages/Categories/ManageCategoriesPage';
import InventoryPage from '../../admin/pages/Inventory/InventoryPage';
import StockAdjustmentsPage from '../../admin/pages/Inventory/StockAdjustmentsPage';
import LowStockPage from '../../admin/pages/Inventory/LowStockPage';
import OrderListPage from '../../admin/pages/Orders/OrderListPage';
import AdminOrderDetailsPage from '../../admin/pages/Orders/OrderDetailsPage';
import ProcessOrderPage from '../../admin/pages/Orders/ProcessOrderPage';
import CancelledOrdersPage from '../../admin/pages/Orders/CancelledOrdersPage';
import CustomerListPage from '../../admin/pages/Customers/CustomerListPage';
import CustomerDetailsPage from '../../admin/pages/Customers/CustomerDetailsPage';
import PaymentsPage from '../../admin/pages/Payments/PaymentsPage';
import RefundsPage from '../../admin/pages/Payments/RefundsPage';
import PaymentDetailsPage from '../../admin/pages/Payments/PaymentDetailsPage';
import DeliveryPage from '../../admin/pages/Delivery/DeliveryPage';
import AssignDeliveryPage from '../../admin/pages/Delivery/AssignDeliveryPage';
import DeliveryStaffPage from '../../admin/pages/Delivery/DeliveryStaffPage';
import TrackingPage from '../../admin/pages/Delivery/TrackingPage';
import CouponsPage from '../../admin/pages/Promotions/CouponsPage';
import BannersPage from '../../admin/pages/Promotions/BannersPage';
import OffersManagementPage from '../../admin/pages/Promotions/OffersManagementPage';
import ReviewsManagementPage from '../../admin/pages/Reviews/ReviewsManagementPage';
import SalesReportsPage from '../../admin/pages/Reports/SalesReportsPage';
import InventoryReportsPage from '../../admin/pages/Reports/InventoryReportsPage';
import OrderReportsPage from '../../admin/pages/Reports/OrderReportsPage';
import NotificationsManagementPage from '../../admin/pages/Notifications/NotificationsManagementPage';
import StoreSettingsPage from '../../admin/pages/Settings/StoreSettingsPage';
import ProfileSettingsPage from '../../admin/pages/Settings/ProfileSettingsPage';
import ShippingSettingsPage from '../../admin/pages/Settings/ShippingSettingsPage';
import PaymentSettingsPage from '../../admin/pages/Settings/PaymentSettingsPage';
import ActivityLogsPage from '../../admin/pages/Audit/ActivityLogsPage';

export const adminRoutes = [
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.ADMIN.LOGIN, element: <AdminLoginPage /> },
      { path: ROUTES.ADMIN.FORGOT_PASSWORD, element: <AdminForgotPasswordPage /> },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
      { path: ROUTES.ADMIN.DASHBOARD, element: <DashboardPage /> },
      { path: ROUTES.ADMIN.PRODUCTS, element: <ProductListPage /> },
      { path: ROUTES.ADMIN.ADD_PRODUCT, element: <AddProductPage /> },
      { path: ROUTES.ADMIN.EDIT_PRODUCT, element: <EditProductPage /> },
      { path: ROUTES.ADMIN.PRODUCT_DETAILS, element: <AdminProductDetailsPage /> },
      { path: ROUTES.ADMIN.PRODUCT_VARIANTS, element: <ProductVariantsPage /> },
      { path: ROUTES.ADMIN.CATEGORIES, element: <CategoryListPage /> },
      { path: ROUTES.ADMIN.MANAGE_CATEGORIES, element: <ManageCategoriesPage /> },
      { path: ROUTES.ADMIN.INVENTORY, element: <InventoryPage /> },
      { path: ROUTES.ADMIN.STOCK_ADJUSTMENTS, element: <StockAdjustmentsPage /> },
      { path: ROUTES.ADMIN.LOW_STOCK, element: <LowStockPage /> },
      { path: ROUTES.ADMIN.ORDERS, element: <OrderListPage /> },
      { path: ROUTES.ADMIN.ORDER_DETAILS, element: <AdminOrderDetailsPage /> },
      { path: ROUTES.ADMIN.PROCESS_ORDER, element: <ProcessOrderPage /> },
      { path: ROUTES.ADMIN.CANCELLED_ORDERS, element: <CancelledOrdersPage /> },
      { path: ROUTES.ADMIN.CUSTOMERS, element: <CustomerListPage /> },
      { path: ROUTES.ADMIN.CUSTOMER_DETAILS, element: <CustomerDetailsPage /> },
      { path: ROUTES.ADMIN.PAYMENTS, element: <PaymentsPage /> },
      { path: ROUTES.ADMIN.REFUNDS, element: <RefundsPage /> },
      { path: ROUTES.ADMIN.PAYMENT_DETAILS, element: <PaymentDetailsPage /> },
      { path: ROUTES.ADMIN.DELIVERY, element: <DeliveryPage /> },
      { path: ROUTES.ADMIN.ASSIGN_DELIVERY, element: <AssignDeliveryPage /> },
      { path: ROUTES.ADMIN.DELIVERY_STAFF, element: <DeliveryStaffPage /> },
      { path: ROUTES.ADMIN.TRACKING, element: <TrackingPage /> },
      { path: ROUTES.ADMIN.COUPONS, element: <CouponsPage /> },
      { path: ROUTES.ADMIN.BANNERS, element: <BannersPage /> },
      { path: ROUTES.ADMIN.OFFERS_MANAGEMENT, element: <OffersManagementPage /> },
      { path: ROUTES.ADMIN.REVIEWS, element: <ReviewsManagementPage /> },
      { path: ROUTES.ADMIN.SALES_REPORTS, element: <SalesReportsPage /> },
      { path: ROUTES.ADMIN.INVENTORY_REPORTS, element: <InventoryReportsPage /> },
      { path: ROUTES.ADMIN.ORDER_REPORTS, element: <OrderReportsPage /> },
      { path: ROUTES.ADMIN.NOTIFICATIONS, element: <NotificationsManagementPage /> },
      { path: ROUTES.ADMIN.STORE_SETTINGS, element: <StoreSettingsPage /> },
      { path: ROUTES.ADMIN.PROFILE_SETTINGS, element: <ProfileSettingsPage /> },
      { path: ROUTES.ADMIN.SHIPPING_SETTINGS, element: <ShippingSettingsPage /> },
      { path: ROUTES.ADMIN.PAYMENT_SETTINGS, element: <PaymentSettingsPage /> },
      { path: ROUTES.ADMIN.ACTIVITY_LOGS, element: <ActivityLogsPage /> },
        ],
      },
    ],
  },
];
