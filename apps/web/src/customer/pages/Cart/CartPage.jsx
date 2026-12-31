import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  BadgePercent,
  Check,
  ChevronLeft,
  ChevronRight,
  Gift,
  Landmark,
  RotateCcw,
  ShoppingBag,
  Tag,
  X,
} from 'lucide-react';
import { formatCurrency } from '@shubamasthu/utils';
import { useCart } from '../../../app/providers/CartProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { useWishlist } from '../../../app/providers/WishlistProvider';
import { ROUTES } from '../../../app/router/routePaths';
import Modal from '../../../components/common/Modal';
import EmptyState from '../../../components/feedback/EmptyState';
import { listCoupons } from '../../../services/mockStore';

const BAG_OFFERS = [
  {
    title: '4.5% Instant Discount',
    desc: 'On Credit Cards EMI on min spend of ₹3,000',
  },
  {
    title: 'Flat 20% Off with SHUBH20',
    desc: 'Save up to ₹1,200 on orders above ₹2,499',
  },
  {
    title: 'Free Insured Delivery',
    desc: 'Complimentary pan-India shipping above ₹1,499',
  },
];

const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const DONATION_OPTIONS = [10, 20, 50, 100];
const GIFT_PACK_FEE = 35;

export default function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    summary,
    couponCode,
    updateQuantity,
    updateItemSize,
    removeItem,
    applyCoupon,
    clearCoupon,
  } = useCart();
  const { toggleItem, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const { data: coupons = [] } = useQuery({ queryKey: ['coupons'], queryFn: listCoupons });

  const [selectedKeys, setSelectedKeys] = useState(() => items.map((i) => i.key));
  const [offerIdx, setOfferIdx] = useState(0);
  const [pincodeOpen, setPincodeOpen] = useState(false);
  const [pincode, setPincode] = useState('');
  const [deliveryEta, setDeliveryEta] = useState('');

  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [couponInput, setCouponInput] = useState(couponCode || '');

  const [giftWrap, setGiftWrap] = useState(false);
  const [donateEnabled, setDonateEnabled] = useState(false);
  const [donationAmount, setDonationAmount] = useState(10);

  const activeSelectedKeys = useMemo(
    () => items.filter((i) => selectedKeys.includes(i.key)).map((i) => i.key),
    [items, selectedKeys],
  );
  const allSelected = items.length > 0 && activeSelectedKeys.length === items.length;
  const selectedItems = items.filter((i) => activeSelectedKeys.includes(i.key));

  const totals = useMemo(() => {
    const baseItems = selectedItems;
    const totalMrp = baseItems.reduce(
      (sum, item) => sum + (item.compareAtPrice > item.unitPrice ? item.compareAtPrice : item.unitPrice) * item.quantity,
      0,
    );
    const saleSubtotal = baseItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const mrpDiscount = Math.max(0, totalMrp - saleSubtotal);
    const couponDiscount = selectedItems.length > 0 ? summary.discount : 0;
    const shippingFee = selectedItems.length > 0 ? summary.shippingFee : 0;
    const tax = selectedItems.length > 0 ? summary.tax : 0;
    const giftFee = giftWrap && selectedItems.length > 0 ? GIFT_PACK_FEE : 0;
    const donationFee = donateEnabled && selectedItems.length > 0 ? donationAmount : 0;
    const baseTotal = selectedItems.length > 0 ? summary.total : 0;
    return {
      totalMrp,
      mrpDiscount,
      couponDiscount,
      shippingFee,
      tax,
      giftFee,
      donationFee,
      total: Math.max(0, baseTotal + giftFee + donationFee),
      itemUnits: baseItems.reduce((s, i) => s + i.quantity, 0),
    };
  }, [selectedItems, summary, giftWrap, donateEnabled, donationAmount]);

  const toggleSelect = (key) => {
    setSelectedKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const toggleSelectAll = () => {
    setSelectedKeys(allSelected ? [] : items.map((i) => i.key));
  };

  const handleBulkRemove = () => {
    if (activeSelectedKeys.length === 0) return;
    activeSelectedKeys.forEach((key) => removeItem(key));
    setSelectedKeys([]);
    showToast(`Removed ${activeSelectedKeys.length} item(s) from bag`, 'info');
  };

  const handleBulkWishlist = () => {
    if (selectedItems.length === 0) return;
    selectedItems.forEach((item) => {
      if (!isWishlisted(item.productId)) toggleItem(item.productId);
      removeItem(item.key);
    });
    setSelectedKeys([]);
    showToast(`Moved ${selectedItems.length} item(s) to wishlist`, 'success');
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      showToast('Enter a valid 6-digit Indian pincode', 'error');
      return;
    }
    setDeliveryEta(`Delivery between 3–5 business days to ${pincode}`);
    setPincodeOpen(false);
  };

  const handleApplyCouponSubmit = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    applyCoupon(couponInput);
    setCouponModalOpen(false);
    showToast(`Applied coupon ${couponInput.trim().toUpperCase()}`, 'success');
  };

  if (items.length === 0) {
    return (
      <div className="myntra-white-page">
        <div className="container page-section">
          <EmptyState
            icon={<ShoppingBag size={28} />}
            title="Your shopping bag is empty"
            description="Explore our curated collections of handloom sarees, linen menswear, dresses, and festive kids clothing."
            actionLabel="Continue Shopping"
            actionTo="/shop"
          />
        </div>
      </div>
    );
  }

  const currentOffer = BAG_OFFERS[offerIdx];

  return (
    <div className="myntra-white-page">
      <div className="myntra-bag-container">
        <div className="myntra-bag-left">
          <div className="myntra-bag-pincode">
            <span>{deliveryEta || 'Check delivery time & services'}</span>
            <button
              type="button"
              className="myntra-bag-outline-btn"
              onClick={() => setPincodeOpen((v) => !v)}
            >
              {pincode && deliveryEta ? 'CHANGE PIN' : 'ENTER PIN CODE'}
            </button>
          </div>
          {pincodeOpen ? (
            <form className="myntra-bag-pin-form" onSubmit={handleCheckPincode}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              />
              <button type="submit">CHECK</button>
            </form>
          ) : null}

          <div className="myntra-bag-offers-box">
            <div className="myntra-bag-offers-head">
              <BadgePercent size={16} />
              <strong>Offers ({BAG_OFFERS.length})</strong>
            </div>

            <div className="myntra-bag-offer-slider">
              <button
                type="button"
                className="myntra-bag-arrow"
                aria-label="Previous offer"
                onClick={() => setOfferIdx((i) => (i - 1 + BAG_OFFERS.length) % BAG_OFFERS.length)}
              >
                <ChevronLeft size={18} />
              </button>

              <div className="myntra-bag-offer-slide">
                <Landmark size={24} strokeWidth={1.6} />
                <div>
                  <strong>{currentOffer.title}</strong>
                  <span>{currentOffer.desc}</span>
                  <Link to={ROUTES.OFFERS} className="myntra-bag-link">
                    View Eligible Styles &rsaquo;
                  </Link>
                </div>
              </div>

              <button
                type="button"
                className="myntra-bag-arrow"
                aria-label="Next offer"
                onClick={() => setOfferIdx((i) => (i + 1) % BAG_OFFERS.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="myntra-bag-dots">
              {BAG_OFFERS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show offer ${idx + 1}`}
                  className={idx === offerIdx ? 'active' : ''}
                  onClick={() => setOfferIdx(idx)}
                />
              ))}
            </div>
          </div>

          <div className="myntra-bag-select-bar">
            <label className="myntra-bag-check-label">
              <input type="checkbox" checked={allSelected} onChange={toggleSelectAll} />
              <span>
                {activeSelectedKeys.length}/{items.length} ITEMS SELECTED
              </span>
            </label>
            <div className="myntra-bag-bulk-actions">
              <button type="button" onClick={handleBulkRemove} disabled={activeSelectedKeys.length === 0}>
                REMOVE
              </button>
              <span className="myntra-bag-vsep" />
              <button type="button" onClick={handleBulkWishlist} disabled={activeSelectedKeys.length === 0}>
                MOVE TO WISHLIST
              </button>
            </div>
          </div>

          <div className="myntra-bag-items">
            {items.map((item) => {
              const checked = activeSelectedKeys.includes(item.key);
              const lineMrp =
                (item.compareAtPrice > item.unitPrice ? item.compareAtPrice : item.unitPrice) *
                item.quantity;
              const lineTotal = item.unitPrice * item.quantity;
              const lineSavings = Math.max(0, lineMrp - lineTotal);
              const sizeChoices = SIZE_OPTIONS.includes(item.size)
                ? SIZE_OPTIONS
                : [item.size, ...SIZE_OPTIONS];

              return (
                <article key={item.key} className="myntra-bag-item">
                  <div className="myntra-bag-item-media">
                    <Link to={`/products/${item.productId}`}>
                      <img src={item.imageUrl} alt={item.name} />
                    </Link>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelect(item.key)}
                      aria-label={`Select ${item.name}`}
                      className="myntra-bag-item-check"
                    />
                  </div>

                  <div className="myntra-bag-item-body">
                    <div className="myntra-bag-item-top">
                      <div>
                        <strong className="myntra-bag-brand">{item.brand || 'SHUBAMASTHU'}</strong>
                        <Link to={`/products/${item.productId}`} className="myntra-bag-name">
                          {item.name}
                        </Link>
                        <div className="myntra-bag-seller">
                          Sold by: SHUBAMASTHU Retail Pvt. Ltd.
                        </div>
                      </div>
                      <button
                        type="button"
                        className="myntra-bag-remove"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => {
                          removeItem(item.key);
                          showToast('Removed from bag', 'info');
                        }}
                      >
                        <X size={18} strokeWidth={1.7} />
                      </button>
                    </div>

                    <div className="myntra-bag-chips">
                      <label className="myntra-bag-chip">
                        <span>Size:</span>
                        <select
                          value={item.size}
                          aria-label={`Select size for ${item.name}`}
                          onChange={(e) => {
                            const nextSize = e.target.value;
                            updateItemSize(item.key, nextSize);
                            setSelectedKeys((prev) =>
                              prev.includes(item.key)
                                ? [
                                    ...prev.filter((k) => k !== item.key),
                                    `${item.productId}::${nextSize}::${item.color || ''}`,
                                  ]
                                : prev,
                            );
                          }}
                        >
                          {sizeChoices.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="myntra-bag-chip">
                        <span>Qty:</span>
                        <select
                          value={item.quantity}
                          aria-label={`Select quantity for ${item.name}`}
                          onChange={(e) => updateQuantity(item.key, Number(e.target.value))}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((q) => (
                            <option key={q} value={q}>
                              {q}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="myntra-bag-price">
                      <strong>{formatCurrency(lineTotal)}</strong>
                      {lineSavings > 0 ? (
                        <>
                          <del>{formatCurrency(lineMrp)}</del>
                          <span className="save">{formatCurrency(lineSavings)} OFF</span>
                        </>
                      ) : null}
                    </div>

                    <div className="myntra-bag-meta-line">
                      <RotateCcw size={13} />
                      <span>
                        <strong>14 days</strong> return available
                      </span>
                    </div>

                    <div className="myntra-bag-meta-line is-delivery">
                      <Check size={14} strokeWidth={2.5} />
                      <span>
                        Delivery between <strong>3 Jan - 6 Jan</strong>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="myntra-bag-right">
          <div className="myntra-bag-section">
            <div className="myntra-bag-section-title">OFFERS &amp; COUPONS</div>
            <Link to={ROUTES.OFFERS} className="myntra-bag-offer-row">
              <span className="flex items-center gap-2">
                <Tag size={15} />
                <strong>1 Offer On Your Bag</strong>
              </span>
              <ChevronRight size={16} />
            </Link>

            <div className="myntra-bag-coupon-row">
              <span className="flex items-center gap-2">
                <Tag size={15} />
                <strong>
                  {summary.appliedCoupon ? `${summary.appliedCoupon.code} Applied` : 'Apply Coupons'}
                </strong>
              </span>
              {summary.appliedCoupon ? (
                <button
                  type="button"
                  className="myntra-bag-outline-btn"
                  onClick={() => {
                    clearCoupon();
                    setCouponInput('');
                    showToast('Coupon removed', 'info');
                  }}
                >
                  REMOVE
                </button>
              ) : (
                <button
                  type="button"
                  className="myntra-bag-outline-btn"
                  onClick={() => setCouponModalOpen(true)}
                >
                  APPLY
                </button>
              )}
            </div>
          </div>

          <div className="myntra-bag-section">
            <div className="myntra-bag-section-title">GIFTING &amp; PERSONALISATION</div>
            <div className="myntra-bag-gift-card">
              <Gift size={28} strokeWidth={1.6} className="myntra-bag-gift-icon" />
              <div>
                <strong>Buying for a loved one?</strong>
                <span>Gift packaging and personalised message on card, Only for &#8377;{GIFT_PACK_FEE}</span>
                <button
                  type="button"
                  className="myntra-bag-link-btn"
                  onClick={() => setGiftWrap((v) => !v)}
                >
                  {giftWrap ? 'REMOVE GIFT PACKAGE' : 'ADD GIFT PACKAGE'}
                </button>
              </div>
            </div>
          </div>

          <div className="myntra-bag-section">
            <div className="myntra-bag-section-title">SUPPORT TRANSFORMATIVE SOCIAL WORK IN INDIA</div>
            <label className="myntra-bag-donate-check">
              <input
                type="checkbox"
                checked={donateEnabled}
                onChange={(e) => setDonateEnabled(e.target.checked)}
              />
              <strong>Donate and make a difference</strong>
            </label>
            <div className="myntra-bag-donate-pills">
              {DONATION_OPTIONS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  className={donateEnabled && donationAmount === amt ? 'active' : ''}
                  onClick={() => {
                    setDonationAmount(amt);
                    setDonateEnabled(true);
                  }}
                >
                  &#8377;{amt}
                </button>
              ))}
            </div>
          </div>

          <div className="myntra-bag-price-box">
            <div className="myntra-bag-section-title">
              PRICE DETAILS ({totals.itemUnits} {totals.itemUnits === 1 ? 'Item' : 'Items'})
            </div>

            <div className="myntra-bag-price-row">
              <span>Total MRP</span>
              <span>{formatCurrency(totals.totalMrp)}</span>
            </div>
            <div className="myntra-bag-price-row">
              <span>Discount on MRP</span>
              <span className="is-teal">&minus; {formatCurrency(totals.mrpDiscount)}</span>
            </div>
            <div className="myntra-bag-price-row">
              <span>Coupon Discount</span>
              {summary.appliedCoupon ? (
                <span className="is-teal">&minus; {formatCurrency(totals.couponDiscount)}</span>
              ) : (
                <button
                  type="button"
                  className="myntra-bag-link-btn"
                  onClick={() => setCouponModalOpen(true)}
                >
                  Apply Coupon
                </button>
              )}
            </div>
            <div className="myntra-bag-price-row">
              <span>Delivery Fee</span>
              <span>
                {totals.shippingFee === 0 ? (
                  <strong className="is-teal">FREE</strong>
                ) : (
                  formatCurrency(totals.shippingFee)
                )}
              </span>
            </div>
            <div className="myntra-bag-price-row">
              <span>Estimated GST</span>
              <span>{formatCurrency(totals.tax)}</span>
            </div>
            {totals.giftFee > 0 ? (
              <div className="myntra-bag-price-row">
                <span>Gift Packaging</span>
                <span>{formatCurrency(totals.giftFee)}</span>
              </div>
            ) : null}
            {totals.donationFee > 0 ? (
              <div className="myntra-bag-price-row">
                <span>Social Work Donation</span>
                <span>{formatCurrency(totals.donationFee)}</span>
              </div>
            ) : null}

            <div className="myntra-bag-price-total">
              <span>Total Amount</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>

            <p className="myntra-bag-disclaimer">
              By placing the order, you agree to SHUBAMASTHU&apos;s{' '}
              <Link to={ROUTES.POLICIES.TERMS}>Terms of Use</Link> and{' '}
              <Link to={ROUTES.POLICIES.PRIVACY}>Privacy Policy</Link>
            </p>

            <button
              type="button"
              className="auth-continue-btn ready"
              disabled={selectedItems.length === 0}
              onClick={() =>
                navigate(ROUTES.CHECKOUT, {
                  state: { giftFee: totals.giftFee, donationFee: totals.donationFee },
                })
              }
            >
              PLACE ORDER
            </button>
          </div>
        </aside>
      </div>

      <Modal open={couponModalOpen} title="Apply Coupon" onClose={() => setCouponModalOpen(false)}>
        <form onSubmit={handleApplyCouponSubmit} className="flex gap-2 mb-4">
          <input
            type="text"
            className="auth-rect-input"
            placeholder="Enter coupon code"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            CHECK
          </button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {coupons.map((c) => (
            <div
              key={c.code}
              style={{
                border: '1px solid #eaeaec',
                padding: '0.85rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div>
                <strong style={{ display: 'inline-block', padding: '2px 8px', border: '1px dashed var(--color-primary)', color: 'var(--color-primary)', fontSize: 12 }}>
                  {c.code}
                </strong>
                <div className="text-xs text-muted mt-2">{c.description}</div>
              </div>
              <button
                type="button"
                className="myntra-bag-outline-btn"
                onClick={() => {
                  setCouponInput(c.code);
                  applyCoupon(c.code);
                  setCouponModalOpen(false);
                  showToast(`Applied ${c.code}`, 'success');
                }}
              >
                APPLY
              </button>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
