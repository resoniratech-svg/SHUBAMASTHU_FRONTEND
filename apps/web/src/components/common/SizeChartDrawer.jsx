import { useEffect, useState } from 'react';
import { Heart, Ruler, ShoppingBag, X } from 'lucide-react';
import { calculateDiscountPercent } from '@shubamasthu/utils';

const SIZE_ROWS = [
  { size: 'XS', brandSize: 'XS', chestIn: 36.0, lengthIn: 26.2, shoulderIn: 16.0 },
  { size: 'S', brandSize: 'S', chestIn: 38.2, lengthIn: 27.0, shoulderIn: 16.7 },
  { size: 'M', brandSize: 'M', chestIn: 41.3, lengthIn: 27.9, shoulderIn: 17.5 },
  { size: 'L', brandSize: 'L', chestIn: 44.5, lengthIn: 28.9, shoulderIn: 18.3 },
  { size: 'XL', brandSize: 'XL', chestIn: 47.6, lengthIn: 29.9, shoulderIn: 19.1 },
  { size: 'XXL', brandSize: '2XL', chestIn: 50.8, lengthIn: 30.9, shoulderIn: 19.9 },
];

function formatRupee(amount) {
  return `₹${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`;
}

function formatMeasure(inches, unit) {
  if (unit === 'cm') return (inches * 2.54).toFixed(1);
  return inches.toFixed(1);
}

function HowToMeasureDiagram() {
  return (
    <div className="myntra-measure-diagram">
      <svg viewBox="0 0 360 280" width="100%" role="img" aria-label="How to measure garment diagram">
        <rect x="0" y="0" width="360" height="280" fill="#f5f5f6" />

        {/* Garment outline */}
        <path
          d="M140 52 C152 68, 208 68, 220 52 L254 68 L284 148 L252 162 L238 122 L238 232 C202 244, 158 244, 122 232 L122 122 L108 162 L76 148 L106 68 Z"
          fill="#ffffff"
          stroke="#535766"
          strokeWidth="1.5"
        />
        {/* Collar rim */}
        <ellipse cx="180" cy="54" rx="40" ry="12" fill="none" stroke="#535766" strokeWidth="1.4" />
        <path d="M140 54 C152 76, 208 76, 220 54" fill="none" stroke="#535766" strokeWidth="1.2" />

        {/* Collar measurement */}
        <ellipse cx="180" cy="50" rx="34" ry="8" fill="none" stroke="#6ea53e" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="60" y1="38" x2="152" y2="48" stroke="#94969f" strokeWidth="0.9" />
        <text x="26" y="42" fontSize="11" fill="#3e4152" fontWeight="600">Collar</text>

        {/* Across Shoulder */}
        <line x1="106" y1="74" x2="254" y2="74" stroke="#6ea53e" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="254" y1="74" x2="300" y2="42" stroke="#94969f" strokeWidth="0.9" />
        <text x="292" y="34" fontSize="11" fill="#3e4152" fontWeight="600" textAnchor="middle">Across</text>
        <text x="292" y="48" fontSize="11" fill="#3e4152" fontWeight="600" textAnchor="middle">Shoulder</text>

        {/* Chest */}
        <path d="M122 128 Q180 144 238 128" fill="none" stroke="#6ea53e" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M122 128 Q180 116 238 128" fill="none" stroke="#6ea53e" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <line x1="56" y1="128" x2="122" y2="128" stroke="#94969f" strokeWidth="0.9" />
        <text x="22" y="132" fontSize="11" fill="#3e4152" fontWeight="600">Chest</text>

        {/* Sleeve Length */}
        <line x1="246" y1="72" x2="274" y2="148" stroke="#6ea53e" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="262" y1="114" x2="296" y2="114" stroke="#94969f" strokeWidth="0.9" />
        <text x="302" y="110" fontSize="11" fill="#3e4152" fontWeight="600">Sleeve</text>
        <text x="302" y="124" fontSize="11" fill="#3e4152" fontWeight="600">Length</text>

        {/* Waist */}
        <path d="M122 204 Q180 220 238 204" fill="none" stroke="#6ea53e" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M122 204 Q180 192 238 204" fill="none" stroke="#6ea53e" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <line x1="56" y1="204" x2="122" y2="204" stroke="#94969f" strokeWidth="0.9" />
        <text x="24" y="208" fontSize="11" fill="#3e4152" fontWeight="600">Waist</text>

        {/* Front Length */}
        <line x1="154" y1="68" x2="154" y2="239" stroke="#6ea53e" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="154" y1="239" x2="154" y2="256" stroke="#94969f" strokeWidth="0.9" />
        <text x="154" y="269" fontSize="11" fill="#3e4152" fontWeight="600" textAnchor="middle">Length</text>
      </svg>
    </div>
  );
}

export default function SizeChartDrawer({
  open,
  product,
  selectedSize,
  recommendedSize,
  wishlisted,
  onSelectSize,
  onAddToBag,
  onToggleWishlist,
  onClose,
}) {
  const [tab, setTab] = useState('chart'); // 'chart' | 'measure'
  const [unit, setUnit] = useState('in'); // 'in' | 'cm'

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !product) return null;

  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const availableSizes = product.sizes?.length ? product.sizes : [];
  const rows =
    availableSizes.length > 0 && availableSizes.some((s) => SIZE_ROWS.some((r) => r.size === s))
      ? SIZE_ROWS.filter((r) => availableSizes.includes(r.size))
      : SIZE_ROWS;
  const activeSize = selectedSize || recommendedSize || rows[0]?.size;

  return (
    <div
      className="myntra-size-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Size Chart"
      onClick={onClose}
    >
      <div className="myntra-size-drawer" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="myntra-size-close"
          aria-label="Close size chart"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.6} />
        </button>

        <div className="myntra-size-product">
          <img
            src={product.images?.[0] || '/images/prod-women-saree.jpg'}
            alt={product.name}
          />
          <div>
            <strong>{product.brand || 'SHUBAMASTHU'}</strong>
            <p>{product.name}</p>
            <div className="myntra-size-price">
              <strong>{formatRupee(product.price)}</strong>
              {product.compareAtPrice > product.price ? (
                <>
                  <del>{formatRupee(product.compareAtPrice)}</del>
                  <span>({discount}% OFF)</span>
                </>
              ) : null}
            </div>
          </div>
        </div>

        <div className="myntra-size-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'chart'}
            className={tab === 'chart' ? 'active' : ''}
            onClick={() => setTab('chart')}
          >
            Size Chart
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'measure'}
            className={tab === 'measure' ? 'active' : ''}
            onClick={() => setTab('measure')}
          >
            How to measure
          </button>
        </div>

        <div className="myntra-size-body">
          {tab === 'chart' ? (
            <>
              <div className="myntra-size-unit-row">
                <div className="myntra-size-unit-pill" role="group" aria-label="Measurement unit">
                  <button
                    type="button"
                    className={unit === 'in' ? 'active' : ''}
                    onClick={() => setUnit('in')}
                  >
                    in
                  </button>
                  <button
                    type="button"
                    className={unit === 'cm' ? 'active' : ''}
                    onClick={() => setUnit('cm')}
                  >
                    cm
                  </button>
                </div>
              </div>

              {recommendedSize ? (
                <div className="myntra-pdp-size-rec" style={{ marginTop: 0, marginBottom: 14 }}>
                  <Ruler size={16} />
                  <span>
                    We recommend <strong>{recommendedSize}</strong> based on popular fit.
                  </span>
                </div>
              ) : null}

              <table className="myntra-size-table">
                <thead>
                  <tr>
                    <th aria-label="Select" />
                    <th>Size</th>
                    <th>Brand Size</th>
                    <th>Chest ({unit})</th>
                    <th>Front Length ({unit})</th>
                    <th>Across Shoulder ({unit})</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const checked = activeSize === row.size;
                    return (
                      <tr
                        key={row.size}
                        className={checked ? 'selected' : ''}
                        onClick={() => onSelectSize(row.size)}
                      >
                        <td>
                          <input
                            type="radio"
                            name="size-chart-choice"
                            checked={checked}
                            onChange={() => onSelectSize(row.size)}
                            aria-label={`Select size ${row.size}`}
                          />
                        </td>
                        <td>{row.size}</td>
                        <td>{row.brandSize}</td>
                        <td>{formatMeasure(row.chestIn, unit)}</td>
                        <td>{formatMeasure(row.lengthIn, unit)}</td>
                        <td>{formatMeasure(row.shoulderIn, unit)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="myntra-size-seller">
                Seller: <strong>SHUBAMASTHU Retail</strong>
              </div>

              <div className="myntra-size-measure-preview">
                <p className="myntra-size-measure-note">
                  * Garment Measurements in {unit === 'in' ? 'Inches' : 'Centimetres'}
                </p>
                <h4>How to measure yourself</h4>
                <HowToMeasureDiagram />
              </div>
            </>
          ) : (
            <div className="myntra-size-measure-full">
              <p className="myntra-size-measure-note">
                * Garment Measurements in {unit === 'in' ? 'Inches' : 'Centimetres'}
              </p>
              <h4>How to measure yourself</h4>
              <HowToMeasureDiagram />
            </div>
          )}
        </div>

        <div className="myntra-size-footer">
          <button
            type="button"
            className="myntra-pdp-bag-btn"
            disabled={product.stock <= 0}
            onClick={() => {
              if (!selectedSize && activeSize) onSelectSize(activeSize);
              onAddToBag(activeSize);
              onClose();
            }}
          >
            <ShoppingBag size={16} />
            <span>{product.stock <= 0 ? 'OUT OF STOCK' : 'ADD TO BAG'}</span>
          </button>
          <button
            type="button"
            className={`myntra-pdp-wish-btn ${wishlisted ? 'active' : ''}`}
            onClick={onToggleWishlist}
          >
            <Heart
              size={16}
              fill={wishlisted ? 'var(--color-primary)' : 'none'}
              color={wishlisted ? 'var(--color-primary)' : '#282c3f'}
            />
            <span>{wishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
