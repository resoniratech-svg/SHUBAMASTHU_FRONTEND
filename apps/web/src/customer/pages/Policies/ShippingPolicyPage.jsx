import Breadcrumbs from '../../../components/common/Breadcrumbs';
export default function ShippingPolicyPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 840 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shipping Policy' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Customer Policy</p>
        <h1 className="page-title">Shipping &amp; Delivery Policy</h1>
        <ul className="text-sm text-muted" style={{ lineHeight: 1.85 }}>
          <li>Complimentary insured shipping on orders above &#8377;1,499; flat &#8377;99 below &#8377;1,499.</li>
          <li>Metro deliveries typically arrive within 2&ndash;3 business days; rest of India within 4&ndash;6 business days.</li>
          <li>Enter your 6-digit Indian PIN code on any product detail page to verify availability.</li>
        </ul>
      </div>
    </div>
  );
}
