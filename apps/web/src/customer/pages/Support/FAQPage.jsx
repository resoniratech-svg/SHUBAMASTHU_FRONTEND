import Breadcrumbs from '../../../components/common/Breadcrumbs';

const FAQS = [
  { q: 'Are all SHUBAMASTHU products sold directly by the brand?', a: 'Yes. SHUBAMASTHU is a single-seller platform — we design, source, inspect, and ship every order directly from our studios.' },
  { q: 'What are the delivery charges?', a: 'Enjoy complimentary insured pan-India shipping on orders above ₹1,499. Orders below ₹1,499 carry a flat ₹99 fee.' },
  { q: 'What is the return and exchange window?', a: 'Eligible unused items with original tags can be returned or exchanged within 14 days of delivery.' },
  { q: 'How do I check delivery availability for my area?', a: 'Enter your 6-digit Indian PIN code on any product detail page to see estimated delivery timelines.' },
  { q: 'Which payment methods are supported?', a: 'UPI, credit/debit cards, net banking, and Cash on Delivery (COD) where serviceable.' },
];

export default function FAQPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 820 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
      <h1 className="page-title mt-2">Frequently Asked Questions</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1.25rem' }}>
        {FAQS.map((item) => (
          <details key={item.q} className="card" style={{ cursor: 'pointer' }}>
            <summary style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.q}</summary>
            <p className="text-sm text-muted" style={{ margin: '0.65rem 0 0' }}>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
