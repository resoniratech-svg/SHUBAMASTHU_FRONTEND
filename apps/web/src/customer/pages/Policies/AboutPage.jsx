import Breadcrumbs from '../../../components/common/Breadcrumbs';

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingBottom: '3rem', maxWidth: 860 }}>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About SHUBAMASTHU' }]} />
      <div className="card mt-3" style={{ padding: '2rem' }}>
        <p className="page-eyebrow">Our Story</p>
        <h1 className="page-title">Crafted in India, Designed for Modern Living</h1>
        <p className="page-subtitle" style={{ lineHeight: 1.75, marginBottom: '1rem' }}>
          SHUBAMASTHU brings together heirloom Indian handloom sarees, tailored linen menswear,
          modern dresses, and organic kids clothing under one direct-to-customer apparel house.
        </p>
        <p className="text-sm text-muted" style={{ lineHeight: 1.75 }}>
          Because every product is owned, quality-checked, and fulfilled directly by SHUBAMASTHU
          without third-party sellers, we maintain consistent craftsmanship, honest INR pricing,
          and attentive customer care from loom to doorstep.
        </p>
      </div>
    </div>
  );
}
