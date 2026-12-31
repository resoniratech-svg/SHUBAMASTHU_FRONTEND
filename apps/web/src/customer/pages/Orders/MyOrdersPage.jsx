import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  ChevronRight,
  Package,
  Search,
  SlidersHorizontal,
  Truck,
  XCircle,
} from 'lucide-react';
import { calculateDiscountPercent, formatCurrency } from '@shubamasthu/utils';
import { ROUTES } from '../../../app/router/routePaths';
import EmptyState from '../../../components/feedback/EmptyState';
import { listOrders, listProducts } from '../../../services/mockStore';
import AccountShell from '../../components/AccountShell';

const STATUS_FILTERS = [
  { id: 'all', label: 'All Orders' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'processing', label: 'Processing' },
  { id: 'cancelled', label: 'Cancelled' },
];

function formatOrderTimestamp(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function getStatusMeta(status) {
  if (status === 'delivered') {
    return {
      label: 'Delivered',
      className: 'is-delivered',
      BadgeIcon: CheckCircle2,
    };
  }
  if (status === 'cancelled') {
    return {
      label: 'Cancelled',
      className: 'is-cancelled',
      BadgeIcon: XCircle,
    };
  }
  if (status === 'shipped' || status === 'out_for_delivery') {
    return {
      label: status === 'out_for_delivery' ? 'Out for delivery' : 'Shipped',
      className: 'is-shipped',
      BadgeIcon: Truck,
    };
  }
  return {
    label: status ? status.replace(/_/g, ' ') : 'Processing',
    className: 'is-processing',
    BadgeIcon: Package,
  };
}

export default function MyOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allOrders = listOrders();
  const { data: products = [] } = useQuery({
    queryKey: ['products', 'frequently-bought'],
    queryFn: () => listProducts(),
  });

  const recommended = products.slice(0, 6);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allOrders.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false;
      if (!q) return true;
      const inOrderNo = order.orderNumber?.toLowerCase().includes(q);
      const inItems = order.items?.some((item) => item.name?.toLowerCase().includes(q));
      return inOrderNo || inItems;
    });
  }, [allOrders, searchQuery, statusFilter]);

  return (
    <AccountShell>
      <div className="myntra-orders-toolbar">
        <div>
          <h2>All orders</h2>
          <span>from anytime</span>
        </div>

        <div className="myntra-orders-controls">
          <div className="myntra-orders-search">
            <Search size={14} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search orders"
            />
          </div>

          <div className="myntra-orders-filter-wrap">
            <button
              type="button"
              className={`myntra-orders-filter-btn ${statusFilter !== 'all' ? 'active' : ''}`}
              onClick={() => setFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={13} />
              <span>{statusFilter === 'all' ? 'Filters' : statusFilter}</span>
            </button>

            {filtersOpen ? (
              <div className="myntra-orders-filter-menu">
                {STATUS_FILTERS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={statusFilter === opt.id ? 'active' : ''}
                    onClick={() => {
                      setStatusFilter(opt.id);
                      setFiltersOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {recommended.length > 0 ? (
        <div className="myntra-orders-recs">
          <h3>Frequently bought by shoppers like you</h3>
          <div className="myntra-orders-recs-row">
            {recommended.map((prod) => {
              const disc = calculateDiscountPercent(prod.price, prod.compareAtPrice);
              return (
                <Link key={prod.id} to={`/products/${prod.id}`} className="myntra-mini-rec-card">
                  <img src={prod.images?.[0]} alt={prod.name} />
                  <div className="myntra-mini-rec-info">
                    <div className="myntra-mini-rec-title">
                      <strong>{prod.brand}</strong> {prod.name}
                    </div>
                    <div className="myntra-mini-rec-price">
                      {prod.compareAtPrice > prod.price ? (
                        <del>{formatCurrency(prod.compareAtPrice)}</del>
                      ) : null}
                      <strong>{formatCurrency(prod.price)}</strong>
                      {disc > 0 ? <span className="off">{disc}% OFF</span> : null}
                    </div>
                    <span className="myntra-mini-rec-size">
                      {prod.sizes?.[0] || 'One Size'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="myntra-orders-list">
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={<Package size={26} />}
            title="No matching orders"
            description="Try clearing your search or status filter, or start shopping our new arrivals."
            actionLabel="Start Shopping"
            actionTo={ROUTES.SHOP}
          />
        ) : (
          filteredOrders.map((order) => {
            const meta = getStatusMeta(order.status);
            const BadgeIcon = meta.BadgeIcon;
            return (
              <div key={order.id} className="myntra-order-card">
                <div className="myntra-order-status-row">
                  <div className={`myntra-order-icon-box ${meta.className}`}>
                    <Package size={20} strokeWidth={1.6} />
                    <span className="myntra-order-icon-badge">
                      <BadgeIcon size={12} strokeWidth={2.5} />
                    </span>
                  </div>
                  <div>
                    <strong className={meta.className}>{meta.label}</strong>
                    <div className="myntra-order-timestamp">
                      on {formatOrderTimestamp(order.updatedAt || order.createdAt)}
                      {order.status === 'cancelled' ? ' As per your request' : ''}
                    </div>
                  </div>
                </div>

                {order.items.map((item, idx) => (
                  <Link
                    key={`${order.id}-${idx}`}
                    to={`/orders/${order.id}`}
                    className="myntra-order-item-card"
                  >
                    <img src={item.imageUrl} alt={item.name} />
                    <div className="myntra-order-item-info">
                      <strong>{item.brand || 'SHUBAMASTHU'}</strong>
                      <div className="myntra-order-item-name">{item.name}</div>
                      <div className="myntra-order-item-meta">
                        Size: {item.size || 'One Size'} &middot; Qty: {item.quantity || 1}
                      </div>
                    </div>
                    <ChevronRight size={18} className="myntra-order-item-arrow" />
                  </Link>
                ))}
              </div>
            );
          })
        )}
      </div>
    </AccountShell>
  );
}
