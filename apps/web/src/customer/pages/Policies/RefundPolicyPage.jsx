import Breadcrumbs from '../../../components/common/Breadcrumbs';
export default function RefundPolicyPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 840 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Refund Policy' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Customer Policy</p>
        <h1 className="page-title">Refund Policy</h1>
        <p className="text-sm text-muted" style={{ lineHeight: 1.75 }}>
          Approved refunds are initiated within 48 hours of quality verification at our studio.
          UPI refunds reflect in 1&ndash;3 business days; card and net banking refunds take 5&ndash;7
          business days.
        </p>
      </div>
    </div>
  );
}
