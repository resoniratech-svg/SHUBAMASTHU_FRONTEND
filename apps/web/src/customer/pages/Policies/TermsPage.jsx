import Breadcrumbs from '../../../components/common/Breadcrumbs';
export default function TermsPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 840 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Legal</p>
        <h1 className="page-title">Terms &amp; Conditions</h1>
        <p className="text-sm text-muted" style={{ lineHeight: 1.75 }}>
          All products displayed on SHUBAMASTHU are sold directly by SHUBAMASTHU Retail Pvt. Ltd.
          in INR (&#8377;). Prices, promotions, and stock availability are confirmed authoritatively
          by the backend at order placement.
        </p>
      </div>
    </div>
  );
}
