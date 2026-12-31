import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Boxes,
  ShoppingCart,
  Users,
  CreditCard,
  Truck,
  Tag,
  MessageSquare,
  BarChart3,
  Bell,
  Settings,
  ClipboardList,
} from 'lucide-react';
import { ROUTES } from '../../app/router/routePaths';

const GROUPS = [
  {
    label: 'Overview',
    links: [{ to: ROUTES.ADMIN.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'Catalog',
    links: [
      { to: ROUTES.ADMIN.PRODUCTS, label: 'Products', icon: Package, end: true },
      { to: ROUTES.ADMIN.CATEGORIES, label: 'Categories', icon: FolderTree, end: true },
      { to: ROUTES.ADMIN.MANAGE_CATEGORIES, label: 'Manage Categories', icon: FolderTree },
      { to: ROUTES.ADMIN.INVENTORY, label: 'Inventory', icon: Boxes, end: true },
      { to: ROUTES.ADMIN.LOW_STOCK, label: 'Low Stock', icon: Boxes },
      { to: ROUTES.ADMIN.STOCK_ADJUSTMENTS, label: 'Stock Adjust', icon: Boxes },
    ],
  },
  {
    label: 'Operations',
    links: [
      { to: ROUTES.ADMIN.ORDERS, label: 'Orders', icon: ShoppingCart, end: true },
      { to: ROUTES.ADMIN.CANCELLED_ORDERS, label: 'Cancelled Orders', icon: ShoppingCart },
      { to: ROUTES.ADMIN.CUSTOMERS, label: 'Customers', icon: Users, end: true },
      { to: ROUTES.ADMIN.PAYMENTS, label: 'Payments', icon: CreditCard, end: true },
      { to: ROUTES.ADMIN.REFUNDS, label: 'Refunds', icon: CreditCard },
      { to: ROUTES.ADMIN.DELIVERY, label: 'Delivery', icon: Truck, end: true },
      { to: ROUTES.ADMIN.ASSIGN_DELIVERY, label: 'Assign Dispatch', icon: Truck },
      { to: ROUTES.ADMIN.DELIVERY_STAFF, label: 'Delivery Staff', icon: Truck },
      { to: ROUTES.ADMIN.TRACKING, label: 'Tracking Updates', icon: Truck },
    ],
  },
  {
    label: 'Growth & System',
    links: [
      { to: ROUTES.ADMIN.BANNERS, label: 'Banners', icon: Tag },
      { to: ROUTES.ADMIN.REVIEWS, label: 'Reviews', icon: MessageSquare },
      { to: ROUTES.ADMIN.SALES_REPORTS, label: 'Sales Reports', icon: BarChart3 },
      { to: ROUTES.ADMIN.INVENTORY_REPORTS, label: 'Inventory Report', icon: BarChart3 },
      { to: ROUTES.ADMIN.ORDER_REPORTS, label: 'Order Report', icon: BarChart3 },
      { to: ROUTES.ADMIN.NOTIFICATIONS, label: 'Notifications', icon: Bell },
      { to: ROUTES.ADMIN.STORE_SETTINGS, label: 'Store Settings', icon: Settings },
      { to: ROUTES.ADMIN.SHIPPING_SETTINGS, label: 'Shipping Rules', icon: Settings },
      { to: ROUTES.ADMIN.PAYMENT_SETTINGS, label: 'Payment Config', icon: Settings },
      { to: ROUTES.ADMIN.PROFILE_SETTINGS, label: 'Admin Profile', icon: Settings },
      { to: ROUTES.ADMIN.ACTIVITY_LOGS, label: 'Audit Logs', icon: ClipboardList },
    ],
  },
];

export default function AdminSidebar({ onNavigate }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <NavLink
        to={ROUTES.ADMIN.DASHBOARD}
        className="brand-link"
        onClick={onNavigate}
        style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.35rem' }}
      >
        <span className="brand-logo-stack" style={{ display: 'inline-flex' }}>
          <img
            src="/shubamasthu_logo.png"
            alt="SHUBAMASTHU Shopping Mall"
            style={{ height: 52, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
          <span className="brand-logo-sub brand-logo-sub--light">GDK</span>
        </span>
        <small style={{ color: '#b7afa5', marginTop: 0 }}>ADMIN CONSOLE</small>
      </NavLink>
      {GROUPS.map((group) => (
        <div key={group.label}>
          <div className="admin-nav-group-label">{group.label}</div>
          <nav className="admin-nav-list" aria-label={group.label}>
            {group.links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className="admin-nav-link"
                onClick={onNavigate}
              >
                <Icon size={16} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      ))}
    </div>
  );
}
