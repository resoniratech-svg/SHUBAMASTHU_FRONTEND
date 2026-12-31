import Breadcrumbs from '../../../components/common/Breadcrumbs';
export default function PrivacyPolicyPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 840 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Legal</p>
        <h1 className="page-title">Privacy Policy</h1>
        <p className="text-sm text-muted" style={{ lineHeight: 1.75 }}>
          SHUBAMASTHU Retail Pvt. Ltd. collects only the contact, shipping, and order details needed
          to fulfil your purchases and provide customer care. Payment credentials are processed by
          authorized gateways and never stored in browser storage or SHUBAMASTHU servers.
        </p>
      </div>
    </div>
  );
}
