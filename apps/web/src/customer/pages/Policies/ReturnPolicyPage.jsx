import Breadcrumbs from '../../../components/common/Breadcrumbs';
export default function ReturnPolicyPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 840 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Return Policy' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Customer Policy</p>
        <h1 className="page-title">Return &amp; Exchange Policy</h1>
        <p className="text-sm text-muted" style={{ lineHeight: 1.75 }}>
          Unworn, unwashed garments with original tags may be returned or exchanged within 14 days
          of delivery. Innerwear or altered garments are non-returnable for hygiene reasons.
        </p>
      </div>
    </div>
  );
}
