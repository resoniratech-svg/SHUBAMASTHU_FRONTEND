import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { useToast } from '../../../app/providers/ToastProvider';
import {
  deleteBanner,
  getDbSnapshot,
  toggleBannerActive,
  upsertBanner,
} from '../../../services/mockStore';

const PRESET_IMAGES = [
  { label: 'Festive Hero', src: '/images/hero-festive.jpg' },
  { label: 'Silk Saree', src: '/images/prod-women-saree.jpg' },
  { label: 'Linen Kurta', src: '/images/prod-men-kurta.jpg' },
  { label: 'Tailored Blazer', src: '/images/prod-men-blazer.jpg' },
  { label: 'Western Dress', src: '/images/prod-women-western.jpg' },
  { label: 'Kids Festive', src: '/images/prod-kids-festive.jpg' },
];

const EMPTY_FORM = {
  eyebrow: 'SPECIAL EDIT',
  title: '',
  subtitle: '',
  ctaText: 'Shop Now',
  destinationUrl: '/shop',
  desktopImage: '/images/hero-festive.jpg',
};

export default function BannersPage() {
  const { showToast } = useToast();
  const fileRef = useRef(null);
  const [banners, setBanners] = useState(() => getDbSnapshot().banners);
  const [form, setForm] = useState(EMPTY_FORM);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, or WebP)', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Image must be smaller than 2 MB for browser demo storage', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, desktopImage: reader.result }));
        showToast(`Loaded "${file.name}"`, 'success');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      setBanners(upsertBanner(form));
      showToast(form.id ? 'Banner updated' : 'Banner published to homepage carousel', 'success');
      setForm(EMPTY_FORM);
    } catch {
      showToast('Could not save banner (storage quota exceeded — try a smaller image or URL)', 'error');
    }
  };

  const handleEdit = (banner) => {
    setForm({
      id: banner.id,
      eyebrow: banner.eyebrow || '',
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      ctaText: banner.ctaText || 'Shop Now',
      destinationUrl: banner.destinationUrl || '/shop',
      desktopImage: banner.desktopImage || '/images/hero-festive.jpg',
      isActive: banner.isActive,
      displayOrder: banner.displayOrder,
    });
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Promotions</p>
        <h1 className="page-title" style={{ margin: 0 }}>
          Homepage Banners ({banners.length})
        </h1>
      </div>

      <div className="editorial-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {banners.map((b) => (
            <div key={b.id} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <img
                src={b.desktopImage}
                alt={b.title}
                style={{ width: 96, height: 60, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ display: 'block' }}>{b.title}</strong>
                <div className="text-xs text-muted">
                  {b.destinationUrl} &middot; {b.isActive ? 'Active' : 'Paused'}
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleEdit(b)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setBanners(toggleBannerActive(b.id))}
                >
                  {b.isActive ? 'Pause' : 'Activate'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setBanners(deleteBanner(b.id))}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="flex items-center justify-between gap-2">
            <h2 style={{ margin: 0, fontSize: '1rem' }}>
              {form.id ? 'Edit Hero Banner' : 'Add Hero Banner'}
            </h2>
            {form.id ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setForm(EMPTY_FORM)}
              >
                Cancel Edit
              </button>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="banner-img-url">Banner Image</label>
            <div style={{ position: 'relative', height: 140, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--color-border)', background: '#231d19', marginBottom: 8 }}>
              <img
                src={form.desktopImage || '/images/hero-festive.jpg'}
                alt="Banner preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  padding: '12px 14px',
                  background: 'linear-gradient(90deg, rgba(22,16,13,0.78) 0%, rgba(22,16,13,0.25) 70%, transparent 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', color: '#f5c976' }}>
                  {form.eyebrow || 'SPECIAL EDIT'}
                </span>
                <strong style={{ fontSize: 15, lineHeight: 1.2, marginTop: 3 }}>
                  {form.title || 'Banner Title Preview'}
                </strong>
                <span style={{ fontSize: 11, opacity: 0.85, marginTop: 3 }}>
                  {form.subtitle || 'Banner subtitle appears here'}
                </span>
              </div>
            </div>

            <div className="flex gap-2 mb-2 flex-wrap">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fileRef.current?.click()}
              >
                <Upload size={14} /> Upload Image
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <span className="text-xs text-muted" style={{ alignSelf: 'center' }}>
                JPG, PNG or WebP (max 2 MB) or paste URL below
              </span>
            </div>

            <input
              id="banner-img-url"
              type="text"
              className="input"
              placeholder="https://... or /images/hero-festive.jpg"
              value={form.desktopImage?.startsWith('data:') ? '' : form.desktopImage}
              onChange={(e) => setForm({ ...form, desktopImage: e.target.value })}
            />

            <div className="flex gap-2 flex-wrap mt-2">
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.src}
                  type="button"
                  title={preset.label}
                  onClick={() => setForm({ ...form, desktopImage: preset.src })}
                  style={{
                    padding: 2,
                    border:
                      form.desktopImage === preset.src
                        ? '2px solid var(--color-primary)'
                        : '1px solid var(--color-border)',
                    borderRadius: 6,
                    background: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={preset.src}
                    alt={preset.label}
                    style={{ width: 42, height: 28, objectFit: 'cover', borderRadius: 4, display: 'block' }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="banner-eyebrow">Eyebrow</label>
            <input
              id="banner-eyebrow"
              className="input"
              value={form.eyebrow}
              onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="banner-title">Title</label>
            <input
              id="banner-title"
              className="input"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="banner-subtitle">Subtitle</label>
            <input
              id="banner-subtitle"
              className="input"
              required
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="banner-cta">CTA Text</label>
              <input
                id="banner-cta"
                className="input"
                value={form.ctaText}
                onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="banner-url">Destination URL</label>
              <input
                id="banner-url"
                className="input"
                value={form.destinationUrl}
                onChange={(e) => setForm({ ...form, destinationUrl: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            {form.id ? 'Save Banner Changes' : 'Publish Banner'}
          </button>
        </form>
      </div>
    </div>
  );
}
