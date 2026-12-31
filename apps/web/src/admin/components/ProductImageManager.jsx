import { useRef, useState } from 'react';
import { Upload, Link2, Trash2, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { useToast } from '../../app/providers/ToastProvider';

const PRESET_IMAGES = [
  { label: 'Saree (Garnet Silk)', value: '/images/prod-women-saree.jpg' },
  { label: 'Dress (Terracotta)', value: '/images/prod-women-western.jpg' },
  { label: 'Kurta (Ivory Linen)', value: '/images/prod-men-kurta.jpg' },
  { label: 'Blazer (Charcoal)', value: '/images/prod-men-blazer.jpg' },
  { label: 'Kids Festive Kurta', value: '/images/prod-kids-festive.jpg' },
  { label: 'Festive Editorial', value: '/images/hero-festive.jpg' },
];

function compressImageFile(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function ProductImageManager({ images = [], onChange }) {
  const fileInputRef = useRef(null);
  const { showToast } = useToast();
  const [urlInput, setUrlInput] = useState('');
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) {
      showToast('Please select valid image files (JPG, PNG, WebP).', 'error');
      return;
    }
    try {
      const dataUrls = await Promise.all(files.map((f) => compressImageFile(f)));
      onChange([...images, ...dataUrls]);
      showToast(`Added ${dataUrls.length} ${dataUrls.length === 1 ? 'image' : 'images'}`, 'success');
    } catch {
      showToast('Could not process one or more images.', 'error');
    }
  };

  const handleAddUrl = () => {
    const clean = urlInput.trim();
    if (!clean) return;
    if (!/^(\/|https?:\/\/|data:image\/)/i.test(clean)) {
      showToast('Enter a valid image URL starting with https://, http://, or /images/', 'error');
      return;
    }
    if (images.includes(clean)) {
      showToast('This image is already added.', 'info');
      return;
    }
    onChange([...images, clean]);
    setUrlInput('');
  };

  const handleSetMain = (idx) => {
    if (idx === 0) return;
    const next = [...images];
    const [picked] = next.splice(idx, 1);
    next.unshift(picked);
    onChange(next);
  };

  const handleMove = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const handleRemove = (idx) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <label className="text-xs fw-700" style={{ textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)' }}>
        Product Images ({images.length})
      </label>

      {/* Dropzone & Upload Button */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
        style={{
          border: `2px dashed ${dragging ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
          borderRadius: 10,
          background: dragging ? 'var(--color-primary-light)' : 'var(--color-bg)',
          padding: '1.35rem 1rem',
          textAlign: 'center',
          cursor: 'pointer',
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <Upload size={22} color="#8b2635" style={{ margin: '0 auto 0.4rem' }} />
        <div className="fw-700 text-sm">Click to upload or drag &amp; drop product photos</div>
        <div className="text-xs text-muted mt-1">
          Supports multiple JPG, PNG, WebP files. Images are resized locally in demo mode (cloud storage in production).
        </div>
      </div>

      {/* Add by Image URL */}
      <div className="flex gap-2">
        <div className="header-search-box" style={{ background: '#fff', borderColor: 'var(--color-border-strong)', flex: 1 }}>
          <Link2 size={15} color="#736a61" />
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Or paste image URL (https://... or /images/...)"
            aria-label="Image URL"
          />
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={handleAddUrl}>
          Add URL
        </button>
      </div>

      {/* Quick Studio Presets */}
      <div>
        <div className="text-xs text-muted mb-1">Quick studio presets:</div>
        <div className="flex flex-wrap gap-2">
          {PRESET_IMAGES.map((preset) => (
            <button
              key={preset.value}
              type="button"
              className="filter-chip"
              onClick={() => {
                if (!images.includes(preset.value)) {
                  onChange([...images, preset.value]);
                }
              }}
            >
              + {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Preview Grid */}
      {images.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(136px, 1fr))', gap: '0.75rem' }}>
          {images.map((src, idx) => (
            <div
              key={`${idx}-${src.slice(0, 24)}`}
              style={{
                border: idx === 0 ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                borderRadius: 8,
                overflow: 'hidden',
                background: '#fff',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '3 / 4', background: 'var(--color-surface-muted)' }}>
                <img
                  src={src}
                  alt={`Product preview ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
                {idx === 0 ? (
                  <span
                    className="badge badge-primary"
                    style={{ position: 'absolute', top: 6, left: 6, background: 'var(--color-primary)', color: '#fff' }}
                  >
                    Main
                  </span>
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-1" style={{ padding: '0.35rem' }}>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 26, height: 26 }}
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    aria-label="Move left"
                  >
                    <ArrowLeft size={13} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 26, height: 26 }}
                    disabled={idx === images.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    aria-label="Move right"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
                {idx !== 0 ? (
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 26, height: 26 }}
                    title="Set as main image"
                    onClick={() => handleSetMain(idx)}
                    aria-label="Set as main image"
                  >
                    <Star size={13} color="#c98a2c" />
                  </button>
                ) : null}
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 26, height: 26 }}
                  title="Remove image"
                  onClick={() => handleRemove(idx)}
                  aria-label="Remove image"
                >
                  <Trash2 size={13} color="#b91c1c" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-muted" style={{ margin: 0 }}>
          No images added yet. Upload files, paste a URL, or pick a preset above.
        </p>
      )}
    </div>
  );
}
