import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { deleteBanner, getDbSnapshot, toggleBannerActive, upsertBanner } from '../../../services/mockStore';

export default function BannersPage() {
  const { showToast } = useToast();
  const [banners, setBanners] = useState(() => getDbSnapshot().banners);
  const [form, setForm] = useState({ eyebrow: 'SPECIAL EDIT', title: '', subtitle: '', ctaText: 'Shop Now', destinationUrl: '/shop', desktopImage: '/images/hero-festive.jpg' });

  const handleAdd = (e) => {
    e.preventDefault();
    setBanners(upsertBanner(form));
    setForm({ eyebrow: 'SPECIAL EDIT', title: '', subtitle: '', ctaText: 'Shop Now', destinationUrl: '/shop', desktopImage: '/images/hero-festive.jpg' });
    showToast('Banner published to homepage carousel', 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Promotions</p>
        <h1 className="page-title" style={{ margin: 0 }}>Homepage Banners ({banners.length})</h1>
      </div>
      <div className="editorial-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {banners.map((b) => (
            <div key={b.id} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <img src={b.desktopImage} alt={b.title} style={{ width: 96, height: 60, objectFit: 'cover', borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <strong>{b.title}</strong>
                <div className="text-xs text-muted">{b.destinationUrl}</div>
              </div>
              <div className="flex gap-2">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setBanners(toggleBannerActive(b.id))}>
                  {b.isActive ? 'Pause' : 'Activate'}
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setBanners(deleteBanner(b.id))}>Delete</button>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={handleAdd} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Add Hero Banner</h2>
          <div className="field"><label>Eyebrow</label><input className="input" value={form.eyebrow} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} /></div>
          <div className="field"><label>Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div className="field"><label>Subtitle</label><input className="input" required value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} /></div>
          <div className="form-grid-2">
            <div className="field"><label>CTA Text</label><input className="input" value={form.ctaText} onChange={(e) => setForm({ ...form, ctaText: e.target.value })} /></div>
            <div className="field"><label>Destination URL</label><input className="input" value={form.destinationUrl} onChange={(e) => setForm({ ...form, destinationUrl: e.target.value })} /></div>
          </div>
          <button type="submit" className="btn btn-primary">Publish Banner</button>
        </form>
      </div>
    </div>
  );
}
