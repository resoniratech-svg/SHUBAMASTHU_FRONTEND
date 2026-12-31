import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, CreditCard, ShieldCheck, CheckCircle2, Plus } from 'lucide-react';
import { addressSchema } from '@shubamasthu/validation';
import { formatCurrency } from '@shubamasthu/utils';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useCart } from '../../../app/providers/CartProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import Breadcrumbs from '../../../components/common/Breadcrumbs';
import Modal from '../../../components/common/Modal';
import EmptyState from '../../../components/feedback/EmptyState';
import { createDemoOrder, listAddresses, saveAddress } from '../../../services/mockStore';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', note: 'Instant confirmation (simulated in demo mode)' },
  { id: 'card', label: 'Credit / Debit Card', note: 'Visa, Mastercard, RuPay (simulated in demo mode)' },
  { id: 'net_banking', label: 'Net Banking', note: 'All major Indian banks (simulated in demo mode)' },
  { id: 'cod', label: 'Cash on Delivery (COD)', note: 'Pay when your order arrives' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { items, summary, couponCode, clearCart } = useCart();
  const { showToast } = useToast();
  const giftFee = Number(location.state?.giftFee || 0);
  const donationFee = Number(location.state?.donationFee || 0);
  const grandTotal = summary.total + giftFee + donationFee;

  const [addresses, setAddresses] = useState(listAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState(() => {
    const def = listAddresses().find((a) => a.isDefault) || listAddresses()[0];
    return def?.id || '';
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [submitting, setSubmitting] = useState(false);
  const [addrModalOpen, setAddrModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: { country: 'India', label: 'home', isDefault: false },
  });

  if (items.length === 0) {
    return (
      <div className="container page-section">
        <EmptyState
          title="No items in checkout"
          description="Add items to your shopping bag before proceeding to checkout."
          actionLabel="Go to Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  const onSaveAddress = (values) => {
    const updated = saveAddress(values);
    setAddresses(updated);
    setSelectedAddressId(updated[0]?.id || '');
    reset();
    setAddrModalOpen(false);
    showToast('Address saved', 'success');
  };

  const handlePlaceOrder = () => {
    const shippingAddress = addresses.find((a) => a.id === selectedAddressId);
    if (!shippingAddress) {
      showToast('Please select or add a delivery address.', 'error');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      const order = createDemoOrder({
        userId: user?.id || 'usr-cust-1',
        items,
        shippingAddress,
        paymentMethod,
        couponCode,
      });
      clearCart();
      setSubmitting(false);
      showToast(`Order ${order.orderNumber} placed (Demo)`, 'success');
      navigate(`/checkout/confirmation/${order.id}`);
    }, 650);
  };

  return (
    <div className="container" style={{ paddingBottom: '3rem' }}>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Bag', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="checkout-steps mt-3">
        <Link to="/cart" className="checkout-step done">
          1. Bag ✓
        </Link>
        <span>&mdash;</span>
        <span className="checkout-step active">2. Address &amp; Payment</span>
        <span>&mdash;</span>
        <span className="checkout-step">3. Confirmation</span>
      </div>

      <div className="demo-strip mb-4">
        <ShieldCheck size={16} />
        <span>
          <strong>Demo Checkout Mode:</strong> No real money is charged and no payment secrets are
          used. Live backend payment verification will connect to <code>SHUBAMASTHU_BACKEND</code>.
        </span>
      </div>

      <div className="bag-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Address Section */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="flex items-center gap-2" style={{ margin: 0, fontSize: '1.05rem' }}>
                <MapPin size={18} color="#8b2635" /> Delivery Address
              </h2>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setAddrModalOpen(true)}
              >
                <Plus size={15} /> Add New
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className="card"
                  style={{
                    padding: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    gap: '0.75rem',
                    borderColor: selectedAddressId === addr.id ? 'var(--color-primary)' : 'var(--color-border)',
                    background: selectedAddressId === addr.id ? 'var(--color-primary-light)' : '#fff',
                  }}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddressId === addr.id}
                    onChange={() => setSelectedAddressId(addr.id)}
                    style={{ accentColor: 'var(--color-primary)', marginTop: 4 }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <strong>{addr.fullName}</strong>
                      <span className="badge badge-neutral">{addr.label || 'home'}</span>
                    </div>
                    <div className="text-sm text-muted mt-2">
                      {addr.line1}
                      {addr.line2 ? `, ${addr.line2}` : ''}, {addr.city}, {addr.state} &ndash;{' '}
                      {addr.postalCode}
                    </div>
                    <div className="text-xs text-muted mt-2">Mobile: +91 {addr.phone}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Section */}
          <div className="card">
            <h2 className="flex items-center gap-2 mb-4" style={{ margin: '0 0 1rem', fontSize: '1.05rem' }}>
              <CreditCard size={18} color="#8b2635" /> Payment Method
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.id}
                  className="card"
                  style={{
                    padding: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    gap: '0.75rem',
                    borderColor: paymentMethod === pm.id ? 'var(--color-primary)' : 'var(--color-border)',
                    background: paymentMethod === pm.id ? 'var(--color-primary-light)' : '#fff',
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                    style={{ accentColor: 'var(--color-primary)', marginTop: 3 }}
                  />
                  <div>
                    <strong>{pm.label}</strong>
                    <div className="text-xs text-muted">{pm.note}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="summary-card">
          <h2 style={{ fontSize: '0.95rem', margin: '0 0 0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1rem' }}>
            {items.map((item) => (
              <div key={item.key} className="flex gap-2 items-center text-sm">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{ width: 40, height: 52, objectFit: 'cover', objectPosition: 'top', borderRadius: 4 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name}
                  </div>
                  <div className="text-xs text-muted">
                    Qty {item.quantity} &middot; {item.size}
                  </div>
                </div>
                <strong>{formatCurrency(item.unitPrice * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span className="text-muted">Subtotal</span>
            <span>{formatCurrency(summary.subtotal)}</span>
          </div>
          <div className="summary-row">
            <span className="text-muted">Discount</span>
            <span className="text-success">&minus;{formatCurrency(summary.discount)}</span>
          </div>
          <div className="summary-row">
            <span className="text-muted">Shipping</span>
            <span>{summary.shippingFee === 0 ? <strong className="text-success">FREE</strong> : formatCurrency(summary.shippingFee)}</span>
          </div>
          <div className="summary-row">
            <span className="text-muted">GST</span>
            <span>{formatCurrency(summary.tax)}</span>
          </div>
          {giftFee > 0 ? (
            <div className="summary-row">
              <span className="text-muted">Gift Packaging</span>
              <span>{formatCurrency(giftFee)}</span>
            </div>
          ) : null}
          {donationFee > 0 ? (
            <div className="summary-row">
              <span className="text-muted">Social Work Donation</span>
              <span>{formatCurrency(donationFee)}</span>
            </div>
          ) : null}
          <div className="summary-total">
            <span>Total Payable</span>
            <span>{formatCurrency(grandTotal)}</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-block btn-lg mt-4"
            disabled={submitting}
            onClick={handlePlaceOrder}
          >
            {submitting ? (
              'Processing Order...'
            ) : (
              <>
                <CheckCircle2 size={18} /> Place Demo Order
              </>
            )}
          </button>
        </aside>
      </div>

      {/* Add Address Modal */}
      <Modal open={addrModalOpen} title="Add Delivery Address" onClose={() => setAddrModalOpen(false)}>
        <form onSubmit={handleSubmit(onSaveAddress)} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="fullName">Full Name</label>
              <input id="fullName" className="input" {...register('fullName')} />
              {errors.fullName ? <span className="field-error">{errors.fullName.message}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="phone">Mobile Number</label>
              <input id="phone" className="input" {...register('phone')} />
              {errors.phone ? <span className="field-error">{errors.phone.message}</span> : null}
            </div>
          </div>
          <div className="field">
            <label htmlFor="line1">Flat / House / Street</label>
            <input id="line1" className="input" {...register('line1')} />
            {errors.line1 ? <span className="field-error">{errors.line1.message}</span> : null}
          </div>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" className="input" {...register('city')} />
              {errors.city ? <span className="field-error">{errors.city.message}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="state">State</label>
              <input id="state" className="input" {...register('state')} />
              {errors.state ? <span className="field-error">{errors.state.message}</span> : null}
            </div>
          </div>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="postalCode">PIN Code</label>
              <input id="postalCode" className="input" maxLength={6} {...register('postalCode')} />
              {errors.postalCode ? <span className="field-error">{errors.postalCode.message}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="label">Address Type</label>
              <select id="label" className="select" {...register('label')}>
                <option value="home">Home</option>
                <option value="work">Work</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Save Address
          </button>
        </form>
      </Modal>
    </div>
  );
}
