import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BadgePercent,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Package,
  Receipt,
  RotateCcw,
  ShoppingBag,
  Truck,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import { ROUTES } from '../../../app/router/routePaths';
import Modal from '../../../components/common/Modal';
import { getDbSnapshot, getOrderById, listOrders } from '../../../services/mockStore';

const ORDER_FAQS = [
  {
    q: 'Where is my order?',
    a: 'You can view live shipment milestones and estimated delivery dates from the Track Order page under Orders & Returns.',
  },
  {
    q: 'Report bad delivery agent behaviour',
    a: 'We take courier feedback seriously. Please share your order ID and details with our care team at care@shubamasthu.in and we will escalate it immediately.',
  },
  {
    q: 'I want to return/exchange the item.',
    a: 'Open your delivered order from Orders & Returns and choose Request Return / Refund within 14 days of delivery.',
  },
  {
    q: 'I am unable to place a return/exchange request.',
    a: 'Items must be unused with original tags intact and within the 14-day return window. Contact care@shubamasthu.in if you still face trouble.',
  },
];

const TOPIC_DATA = [
  {
    id: 'account',
    label: 'Account',
    tone: 'is-rose',
    Icon: Users,
    description:
      'For account related issues refer to the below questions to get complete information. If you still need help, reach us at care@shubamasthu.in.',
    faqs: [
      {
        q: 'How do I login to my SHUBAMASTHU account?',
        a: 'Click Profile → LOGIN / SIGNUP, enter your registered email address, agree to the Terms & Privacy Policy, and verify using the OTP sent to your email.',
      },
      {
        q: 'I am not able to login to my account.',
        a: 'Double-check your email address spelling and ensure your internet connection is active. You can also choose "Login using password" on the sign-in screen.',
      },
      {
        q: 'Why am I not getting an OTP?',
        a: 'Please check your spam/promotions folder and wait 30 seconds before tapping Resend OTP.',
      },
      {
        q: 'I am not getting the Forgot Password link.',
        a: 'Ensure you entered the exact email address linked to your SHUBAMASTHU account and check spam/junk folders.',
      },
      {
        q: 'Why is my account locked?',
        a: 'Multiple failed login attempts can temporarily lock access for your safety. Wait 15 minutes or contact care@shubamasthu.in.',
      },
      {
        q: 'Why are you collecting my personal details?',
        a: 'Your name, email, and address are used only to process orders, arrange deliveries, and provide customer support.',
      },
    ],
  },
  {
    id: 'returns',
    label: 'Returns & Exchanges',
    tone: 'is-slate',
    Icon: RotateCcw,
    description:
      'Based on the Return/Exchange policy updated on each product page, requests are accepted within 14 days of delivery. Pickup and refund timelines depend on your payment mode.',
    showOrdersLink: true,
    faqs: [
      {
        q: "What is SHUBAMASTHU's Return and Exchange policy?",
        a: 'Most apparel can be returned or exchanged within 14 days of delivery if unworn, unwashed, and with original tags attached.',
      },
      {
        q: 'What is Style Exchange?',
        a: 'Style Exchange lets you swap a delivered item for a different size or similar variant directly through our support team.',
      },
      {
        q: 'What is Self-Ship & how do I do it?',
        a: 'If reverse pickup is unavailable at your pincode, you may courier the packed item to our Bengaluru studio and share the receipt for reimbursement.',
      },
      {
        q: 'What are my Pick-Up timelines?',
        a: 'Reverse pickups are typically scheduled within 2–3 business days after your return request is approved.',
      },
      {
        q: 'What are my Refund timelines?',
        a: 'Refunds are initiated within 24–48 hours of quality check completion and reflect in 3–7 business days depending on your bank.',
      },
      {
        q: 'Why is my Return put on hold/declined?',
        a: 'Returns may be declined if tags are missing, the item shows signs of wear, or the 14-day return window has passed.',
      },
    ],
  },
  {
    id: 'offers',
    label: 'Offers',
    tone: 'is-amber',
    Icon: BadgePercent,
    description:
      'For bank and coupon offers you can refer to the shopping bag and Coupons page. Discounts apply directly to eligible orders based on minimum spend rules.',
    showOrdersLink: true,
    faqs: [
      {
        q: 'What are the Current Offers? Where can I find them?',
        a: 'Visit the Coupons page under Account or the Offers page to copy active codes like SHUBH20, FESTIVE500, and WELCOME10.',
      },
      {
        q: 'What is Instant Cashback?',
        a: 'Instant discounts and bank offers are deducted directly on the Bag/Payment screen when eligibility criteria are met.',
      },
      {
        q: 'How does offer recovery happen on returns?',
        a: 'If a partial return brings your order below a coupon’s minimum spend, the discount is adjusted proportionately in your refund.',
      },
      {
        q: 'Why am I not getting a full refund?',
        a: 'Check whether a coupon discount, shipping fee, or gift packaging charge applied to your original order.',
      },
      {
        q: 'How do I apply Coupons?',
        a: 'On the Shopping Bag page, click Apply Coupons → APPLY, pick or paste your coupon code, and tap APPLY.',
      },
      {
        q: 'Why am I not able to apply a Coupon?',
        a: 'Verify that your selected bag items meet the coupon’s minimum order amount and that the code has not expired.',
      },
    ],
  },
  {
    id: 'payments',
    label: 'Payments',
    tone: 'is-teal',
    Icon: Wallet,
    description:
      'You can pay using Cash on Delivery (available in selected pin codes), Credit Card, Debit Card, Net Banking, or UPI. Refund timelines differ by payment method.',
    faqs: [
      {
        q: 'Cards, Net banking',
        a: 'We accept Visa, Mastercard, RuPay, and major Indian banks via secure encrypted checkout.',
      },
      {
        q: 'Cash on Delivery',
        a: 'COD is available on eligible orders and pincodes. Keep the exact payable amount ready at delivery.',
      },
      {
        q: 'UPI',
        a: 'Pay instantaneously using any UPI app at checkout.',
      },
      {
        q: 'EMI',
        a: 'Eligible credit card EMI options appear automatically on orders meeting minimum spend criteria.',
      },
      {
        q: 'My payment was deducted but order failed',
        a: 'Any debited amount for an unconfirmed order is automatically reversed by your bank within 3–5 business days.',
      },
    ],
  },
  {
    id: 'charges',
    label: 'Cancellations & Charges',
    tone: 'is-blush',
    Icon: Receipt,
    description:
      'You can track the status of your order in the Orders & Returns section. Order cancellation and address modification are allowed before dispatch.',
    showOrdersLink: true,
    faqs: [
      {
        q: 'Extra charges, Convenience fee',
        a: 'A small platform fee may apply on orders; complimentary pan-India shipping is automatically unlocked above ₹1,499.',
      },
      {
        q: 'Cancellation Policy',
        a: 'Orders in confirmed, processing, or packed status can be cancelled directly from Order Details before shipment handover.',
      },
      {
        q: 'Refund timelines for Cancellation',
        a: 'Prepaid refunds for cancelled orders are initiated immediately and reflect within 3–7 business days.',
      },
      {
        q: 'Where can I change the delivery address for my order?',
        a: 'Manage saved addresses from Account → Addresses before placing your order.',
      },
      {
        q: 'Why did SHUBAMASTHU cancel my shipment?',
        a: 'Rare cancellations happen due to quality check failure or stock mismatch, and full refunds are issued automatically.',
      },
      {
        q: 'How do I track my order?',
        a: 'Go to Orders & Returns → click your order → Track Shipment.',
      },
      {
        q: 'Deliver on specific date / Faster',
        a: 'Metro orders typically arrive in 2–3 business days; standard pan-India delivery takes 4–6 business days.',
      },
    ],
  },
];

const QUICK_NON_ORDER_FAQS = TOPIC_DATA[0].faqs.slice(0, 4);
const DATE_WINDOWS = ['Last 30 Days', 'Last 90 Days', 'All Time'];

function formatOrderShortDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function HelpCenterPage({ defaultSection = 'orders' }) {
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get('orderId');
  const queryTopicParam = searchParams.get('topic');

  const [section, setSection] = useState(
    queryTopicParam ? 'non-order' : orderIdParam ? 'orders' : defaultSection,
  );
  const [activeTopicId, setActiveTopicId] = useState(queryTopicParam || null);
  const [openFaqKey, setOpenFaqKey] = useState(null);
  const [dateIdx, setDateIdx] = useState(0);
  const [postalOpen, setPostalOpen] = useState(false);

  const allOrders = listOrders();
  const selectedOrder =
    (orderIdParam ? getOrderById(orderIdParam) : null) || allOrders[0] || null;

  const tickets = useMemo(() => {
    const raw = getDbSnapshot().tickets || [];
    return raw;
  }, []);

  const activeTopic = TOPIC_DATA.find((t) => t.id === activeTopicId) || null;
  const orderItem = selectedOrder?.items?.[0] || null;

  const toggleFaq = (key) => {
    setOpenFaqKey((prev) => (prev === key ? null : key));
  };

  const renderOrderStatusIcon = (status) => {
    if (status === 'delivered') return <CheckCircle2 size={14} className="is-teal" />;
    if (status === 'cancelled') return <XCircle size={14} className="is-rose" />;
    return <Truck size={14} className="is-blue" />;
  };

  return (
    <div className="myntra-white-page">
      <div className="myntra-help-container">
        <div className="myntra-help-topbar">
          <div>
            <h1>HELP CENTER</h1>
            <p>We are here to help you</p>
          </div>

          <div className="myntra-help-orders-box">
            <ShoppingBag size={28} strokeWidth={1.3} className="myntra-help-bag-icon" />
            <div>
              <strong>TRACK, CANCEL, RETURN/EXCHANGE</strong>
              <span>Manage your purchases</span>
            </div>
            <Link to={ROUTES.MY_ORDERS} className="myntra-help-orders-btn">
              ORDERS
            </Link>
          </div>
        </div>

        <div className="myntra-help-grid">
          <aside className="myntra-help-sidebar" aria-label="Help query types">
            <div className="myntra-help-sidebar-heading">SELECT QUERY TYPE</div>

            <div className="myntra-help-nav-group">
              <button
                type="button"
                className={section === 'orders' ? 'active' : ''}
                onClick={() => {
                  setSection('orders');
                  setActiveTopicId(null);
                  setOpenFaqKey(null);
                }}
              >
                <span>Order Related Queries</span>
                <ChevronRight size={15} />
              </button>
              <button
                type="button"
                className={section === 'non-order' ? 'active' : ''}
                onClick={() => {
                  setSection('non-order');
                  setActiveTopicId(null);
                  setOpenFaqKey(null);
                }}
              >
                <span>Non-order Related Issues</span>
                <ChevronRight size={15} />
              </button>
              <button
                type="button"
                className={section === 'recent' ? 'active' : ''}
                onClick={() => {
                  setSection('recent');
                  setActiveTopicId(null);
                  setOpenFaqKey(null);
                }}
              >
                <span>Recent Issues</span>
                <ChevronRight size={15} />
              </button>
            </div>

            <div className="myntra-help-nav-divider" />

            <Link to={ROUTES.SUPPORT.FAQ} className="myntra-help-faq-link">
              <span>Frequently Asked Questions</span>
              <ChevronRight size={15} />
            </Link>

            <div className="myntra-help-postal">
              Want to reach us old style? Here is our{' '}
              <button type="button" onClick={() => setPostalOpen(true)}>
                postal address
              </button>
            </div>
          </aside>

          <div className="myntra-help-content">
            {section === 'orders' ? (
              <div className="myntra-help-panel">
                {selectedOrder && orderItem ? (
                  <div className="myntra-help-order-wrap">
                    <div className="myntra-help-order-status">
                      <div className="myntra-help-pkg-circle">
                        <Package size={18} strokeWidth={1.6} />
                        <span className="badge-dot">
                          {renderOrderStatusIcon(selectedOrder.status)}
                        </span>
                      </div>
                      <div>
                        <strong className={`status-${selectedOrder.status}`}>
                          {selectedOrder.status.replace(/_/g, ' ')}
                        </strong>
                        <span>
                          On {formatOrderShortDate(selectedOrder.updatedAt || selectedOrder.createdAt)}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/orders/${selectedOrder.id}`}
                      className="myntra-help-order-item"
                    >
                      <img src={orderItem.imageUrl} alt={orderItem.name} />
                      <div>
                        <strong>{orderItem.brand || 'SHUBAMASTHU'}</strong>
                        <span>{orderItem.name}</span>
                        <small>Size: {orderItem.size || 'One Size'}</small>
                      </div>
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                ) : (
                  <p className="text-sm text-muted">
                    No orders found yet. Once you place an order, you can select it here for quick help.
                  </p>
                )}

                <div className="myntra-help-faq-list">
                  {ORDER_FAQS.map((item, idx) => {
                    const key = `ord-${idx}`;
                    const open = openFaqKey === key;
                    return (
                      <div key={key} className="myntra-help-faq-row">
                        <button type="button" onClick={() => toggleFaq(key)}>
                          <span>{item.q}</span>
                          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>
                        {open ? <p>{item.a}</p> : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {section === 'non-order' && !activeTopic ? (
              <div>
                <h2 className="myntra-help-browse-title">Browse Topics</h2>
                <div className="myntra-help-topics-grid">
                  {TOPIC_DATA.map(({ id, label, tone, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className="myntra-help-topic-card"
                      onClick={() => {
                        setActiveTopicId(id);
                        setOpenFaqKey(null);
                      }}
                    >
                      <span className={`myntra-help-topic-icon ${tone}`}>
                        <Icon size={20} strokeWidth={1.6} />
                      </span>
                      <strong>{label}</strong>
                    </button>
                  ))}
                </div>

                <div className="myntra-help-faq-list">
                  {QUICK_NON_ORDER_FAQS.map((item, idx) => {
                    const key = `quick-${idx}`;
                    const open = openFaqKey === key;
                    return (
                      <div key={key} className="myntra-help-faq-row">
                        <button type="button" onClick={() => toggleFaq(key)}>
                          <span>{item.q}</span>
                          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>
                        {open ? <p>{item.a}</p> : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {section === 'non-order' && activeTopic ? (
              <div>
                <div className="myntra-help-topic-tabs" role="tablist">
                  {TOPIC_DATA.map(({ id, label, tone, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={id === activeTopic.id}
                      className={id === activeTopic.id ? 'active' : ''}
                      onClick={() => {
                        setActiveTopicId(id);
                        setOpenFaqKey(null);
                      }}
                    >
                      <span className={`myntra-help-topic-icon ${tone}`}>
                        <Icon size={19} strokeWidth={1.6} />
                      </span>
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                <div className="myntra-help-topic-detail">
                  <div className="myntra-help-topic-detail-head">
                    <activeTopic.Icon size={18} strokeWidth={1.7} />
                    <strong>{activeTopic.label}</strong>
                  </div>
                  <p className="myntra-help-topic-desc">{activeTopic.description}</p>
                  {activeTopic.showOrdersLink ? (
                    <Link to={ROUTES.MY_ORDERS} className="myntra-help-orders-link">
                      Link to Orders page <ChevronRight size={14} />
                    </Link>
                  ) : null}

                  <div className="myntra-help-faq-list is-detail">
                    {activeTopic.faqs.map((item, idx) => {
                      const key = `${activeTopic.id}-${idx}`;
                      const open = openFaqKey === key;
                      return (
                        <div key={key} className="myntra-help-faq-row">
                          <button type="button" onClick={() => toggleFaq(key)}>
                            <strong>{item.q}</strong>
                            <ChevronDown
                              size={16}
                              style={{
                                transform: open ? 'rotate(180deg)' : 'none',
                                transition: 'transform 150ms ease',
                              }}
                            />
                          </button>
                          {open ? <p>{item.a}</p> : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}

            {section === 'recent' ? (
              <div>
                <div className="myntra-help-recent-head">
                  <span>
                    Queries from <strong>{DATE_WINDOWS[dateIdx]}</strong>
                  </span>
                  <button
                    type="button"
                    className="myntra-help-change-btn"
                    onClick={() => setDateIdx((i) => (i + 1) % DATE_WINDOWS.length)}
                  >
                    CHANGE
                  </button>
                </div>

                {tickets.length === 0 ? (
                  <div className="myntra-help-recent-empty">
                    <div className="myntra-help-empty-circle" aria-hidden="true" />
                    <strong>No queries found</strong>
                    <p>
                      There were no queries raised
                      <br />
                      in <strong>{DATE_WINDOWS[dateIdx]}</strong>
                    </p>
                    <div className="myntra-help-diff-dates">
                      Search queries from{' '}
                      <button
                        type="button"
                        onClick={() => setDateIdx((i) => (i + 1) % DATE_WINDOWS.length)}
                      >
                        Different dates
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="myntra-help-faq-list">
                    {tickets.map((t) => (
                      <div key={t.id} className="myntra-help-ticket-row">
                        <strong>{t.subject}</strong>
                        <span>{t.id}</span>
                        <p>{t.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <Modal open={postalOpen} title="Postal Address" onClose={() => setPostalOpen(false)}>
        <div className="text-sm" style={{ lineHeight: 1.6, color: '#3e4152' }}>
          <strong>SHUBAMASTHU Retail Pvt. Ltd.</strong>
          <br />
          100 Feet Road, Indiranagar
          <br />
          Bengaluru, Karnataka 560038
          <br />
          India
          <br />
          <br />
          <strong>Email:</strong> care@shubamasthu.in
          <br />
          <strong>Phone:</strong> +91 80 4123 8900
          <br />
          <strong>Hours:</strong> Mon&ndash;Sat, 9:30 AM &ndash; 7:00 PM IST
        </div>
      </Modal>
    </div>
  );
}
