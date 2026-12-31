import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  Headphones,
  Heart,
  Package,
  Star,
  Truck,
  XCircle,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@shubamasthu/utils';
import { useToast } from '../../../app/providers/ToastProvider';
import { useWishlist } from '../../../app/providers/WishlistProvider';
import { ROUTES } from '../../../app/router/routePaths';
import Modal from '../../../components/common/Modal';
import EmptyState from '../../../components/feedback/EmptyState';
import {
  customerCancelOrder,
  getOrderById,
  listProducts,
  requestOrderRefund,
} from '../../../services/mockStore';
import AccountShell from '../../components/AccountShell';

function formatDetailDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatDetailTime(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const { showToast } = useToast();
  const { toggleItem, isWishlisted } = useWishlist();
  const [order, setOrder] = useState(() => getOrderById(orderId));
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [reason, setReason] = useState('');

  const { data: allProducts = [] } = useQuery({
    queryKey: ['products', 'order-recs'],
    queryFn: () => listProducts(),
  });

  if (!order) {
    return (
      <AccountShell>
        <EmptyState
          title="Order not found"
          description="Check the order number and try again."
          actionLabel="My Orders"
          actionTo={ROUTES.MY_ORDERS}
        />
      </AccountShell>
    );
  }

  const primaryItem = order.items?.[0] || {};
  const recommended = allProducts
    .filter((p) => p.id !== primaryItem.productId)
    .slice(0, 6);

  const canCancel = ['confirmed', 'processing', 'packed'].includes(order.status);
  const canRefund = order.status === 'delivered';

  const statusConfig =
    order.status === 'delivered'
      ? {
          cls: 'is-delivered',
          eyebrow: 'Order got delivered on',
          Icon: CheckCircle2,
        }
      : order.status === 'cancelled'
        ? {
            cls: 'is-cancelled',
            eyebrow: 'Order was cancelled on',
            Icon: XCircle,
          }
        : order.status === 'shipped' || order.status === 'out_for_delivery'
          ? {
              cls: 'is-shipped',
              eyebrow: 'Order shipped on',
              Icon: Truck,
            }
          : {
              cls: 'is-processing',
              eyebrow: 'Order placed on',
              Icon: Package,
            };

  const StatusIcon = statusConfig.Icon;

  const handleCancel = (e) => {
    e.preventDefault();
    const updated = customerCancelOrder(order.id, reason || 'Changed my mind');
    if (updated) {
      setOrder(updated);
      setCancelOpen(false);
      setReason('');
      showToast(`Order ${order.orderNumber} cancelled`, 'info');
    }
  };

  const handleRefund = (e) => {
    e.preventDefault();
    requestOrderRefund({
      orderId: order.id,
      reason: reason || 'Size / fit issue',
      amount: order.total,
    });
    setRefundOpen(false);
    setReason('');
    showToast('Return / refund request submitted for review', 'success');
  };

  const handleRate = (star) => {
    setRating(star);
    showToast(`Thanks for rating ${star}/5 stars!`, 'success');
  };

  return (
    <AccountShell>
      <div className="myntra-od-shell">
        <div className="myntra-od-hero">
          <Link
            to={`${ROUTES.SUPPORT.CONTACT}?orderId=${order.id}`}
            className="myntra-od-help-pill"
          >
            <Headphones size={15} />
            <span>Help</span>
          </Link>

          <img
            src={primaryItem.imageUrl || '/images/prod-women-saree.jpg'}
            alt={primaryItem.name || 'Ordered item'}
            className="myntra-od-main-img"
          />

          <div className="myntra-od-meta">
            <strong>{primaryItem.brand || 'SHUBAMASTHU'}</strong>
            <span className="myntra-od-name">{primaryItem.name}</span>
            <span className="myntra-od-sub">
              Size: {primaryItem.size || 'One Size'} &middot; Quantity: {primaryItem.quantity || 1}
            </span>
            <span className="myntra-od-id">Order ID: # {order.orderNumber}</span>
          </div>
        </div>

        <div className={`myntra-od-status-banner ${statusConfig.cls}`}>
          <div>
            <small>{statusConfig.eyebrow}</small>
            <strong>{formatDetailDate(order.updatedAt || order.createdAt)}</strong>
            <span>{formatDetailTime(order.updatedAt || order.createdAt)}</span>
          </div>
          <div className="myntra-od-status-art" aria-hidden="true">
            <StatusIcon size={34} strokeWidth={1.7} />
          </div>
        </div>

        {order.status === 'delivered' ? (
          <div className="myntra-od-rate-card">
            <img
              src={primaryItem.imageUrl || '/images/prod-women-saree.jpg'}
              alt=""
            />
            <div>
              <strong>Rate this product</strong>
              <div className="myntra-od-stars" role="group" aria-label="Rate this product">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => handleRate(star)}
                    >
                      <Star
                        size={22}
                        strokeWidth={1.6}
                        fill={filled ? '#f59e0b' : 'none'}
                        color={filled ? '#f59e0b' : '#b4b6be'}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        {recommended.length > 0 ? (
          <div className="myntra-od-recs">
            <h3>Items that go well with this item</h3>
            <div className="myntra-od-recs-row">
              {recommended.map((prod) => {
                const wishlisted = isWishlisted(prod.id);
                return (
                  <div key={prod.id} className="myntra-od-rec-card">
                    <Link to={`/products/${prod.id}`}>
                      <img src={prod.images?.[0]} alt={prod.name} />
                    </Link>
                    <div className="myntra-od-rec-foot">
                      <Link to={`/products/${prod.id}`} title={prod.name}>
                        {prod.brand || prod.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Toggle wishlist for ${prod.name}`}
                        onClick={() => {
                          const added = toggleItem(prod.id);
                          showToast(added ? 'Added to wishlist' : 'Removed from wishlist', 'info');
                        }}
                      >
                        <Heart
                          size={15}
                          fill={wishlisted ? 'var(--color-primary)' : 'none'}
                          color={wishlisted ? 'var(--color-primary)' : '#535766'}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="myntra-od-summary-card">
          <div className="myntra-od-summary-head">
            <div>
              <strong>Delivery Address</strong>
              <p>
                {order.shippingAddress?.fullName}, {order.shippingAddress?.line1},{' '}
                {order.shippingAddress?.city}, {order.shippingAddress?.state} -{' '}
                {order.shippingAddress?.postalCode}
              </p>
              <span className="text-xs text-muted">
                Placed on {formatDate(order.createdAt)}
              </span>
            </div>

            <div className="myntra-od-price-summary">
              <div>
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div>
                <span>Discount</span>
                <span className="is-teal">&minus;{formatCurrency(order.discount)}</span>
              </div>
              <div>
                <span>Shipping</span>
                <span>{order.shippingFee === 0 ? 'FREE' : formatCurrency(order.shippingFee)}</span>
              </div>
              <div className="total">
                <span>Total Paid</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="myntra-od-action-row">
            {canCancel ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setCancelOpen(true)}
              >
                Cancel Order
              </button>
            ) : null}
            {canRefund ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setRefundOpen(true)}
              >
                Request Return / Refund
              </button>
            ) : null}
            <Link to={`/orders/${order.id}/track`} className="btn btn-primary btn-sm">
              Track Shipment
            </Link>
          </div>
        </div>
      </div>

      <Modal open={cancelOpen} title="Cancel Order" onClose={() => setCancelOpen(false)}>
        <form onSubmit={handleCancel} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="field">
            <label htmlFor="cancel-r">Reason for cancellation</label>
            <textarea
              id="cancel-r"
              className="textarea"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Ordered wrong size"
            />
          </div>
          <button type="submit" className="auth-continue-btn ready">
            CONFIRM CANCELLATION
          </button>
        </form>
      </Modal>

      <Modal open={refundOpen} title="Request Return / Refund" onClose={() => setRefundOpen(false)}>
        <form onSubmit={handleRefund} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="field">
            <label htmlFor="ref-r">Reason for return</label>
            <textarea
              id="ref-r"
              className="textarea"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Fit issue, exchange or refund needed"
            />
          </div>
          <button type="submit" className="auth-continue-btn ready">
            SUBMIT REQUEST
          </button>
        </form>
      </Modal>
    </AccountShell>
  );
}
