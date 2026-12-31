import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Ruler } from 'lucide-react';
import { calculateDiscountPercent, formatCurrency } from '@shubamasthu/utils';
import { useCart } from '../../app/providers/CartProvider';
import { useToast } from '../../app/providers/ToastProvider';
import Modal from './Modal';

export default function QuickAddModal({ open, product, onClose, onAdded }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const sizes = product?.sizes || [];
  const colors = product?.colors || [];

  const [selectedSize, setSelectedSize] = useState(sizes.length === 1 ? sizes[0] : '');
  const [selectedColor, setSelectedColor] = useState(colors.length === 1 ? colors[0]?.name : '');
  const [error, setError] = useState('');

  if (!open || !product) return null;

  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const needsSize = sizes.length > 1;
  const needsColor = colors.length > 1;

  const handleConfirm = () => {
    if (needsColor && !selectedColor) {
      setError('Please select a colour to continue.');
      return;
    }
    if ((sizes.length > 0 && !selectedSize) || (needsSize && !selectedSize)) {
      setError('Please select a size before adding to bag.');
      return;
    }
    setError('');
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      imageUrl: product.images?.[0] || '/images/prod-women-saree.jpg',
      unitPrice: product.price,
      compareAtPrice: product.compareAtPrice,
      size: selectedSize || sizes[0] || 'One Size',
      color: selectedColor || colors[0]?.name || '',
      maxStock: product.stock,
      quantity: 1,
    });
    showToast(
      `Added "${product.name}" (${selectedSize || sizes[0] || 'One Size'}) to bag`,
      'success',
    );
    onAdded?.();
    setSelectedSize(sizes.length === 1 ? sizes[0] : '');
    setSelectedColor(colors.length === 1 ? colors[0]?.name : '');
    onClose();
  };

  const handleClose = () => {
    setError('');
    setSelectedSize(sizes.length === 1 ? sizes[0] : '');
    setSelectedColor(colors.length === 1 ? colors[0]?.name : '');
    onClose();
  };

  return (
    <Modal open={open} title="Select Options" onClose={handleClose}>
      <div className="flex gap-3 items-start mb-4" style={{ paddingBottom: '0.85rem', borderBottom: '1px solid var(--color-border)' }}>
        <img
          src={product.images?.[0] || '/images/prod-women-saree.jpg'}
          alt={product.name}
          style={{ width: 68, height: 90, objectFit: 'cover', objectPosition: 'top', borderRadius: 6, flexShrink: 0 }}
        />
        <div style={{ minWidth: 0 }}>
          <div className="product-brand">{product.brand || 'SHUBAMASTHU'}</div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>{product.name}</div>
          <div className="product-price-row" style={{ margin: 0 }}>
            <span className="price-current">{formatCurrency(product.price)}</span>
            {product.compareAtPrice > product.price ? (
              <>
                <span className="price-mrp">{formatCurrency(product.compareAtPrice)}</span>
                <span className="price-discount">({discount}% OFF)</span>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {colors.length > 0 ? (
        <div className="mb-4">
          <div className="text-xs fw-700 mb-2" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Select Colour:{' '}
            <span className={selectedColor ? 'text-primary' : 'text-muted'}>
              {selectedColor || 'Required'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c.name}
                type="button"
                className="flex items-center gap-2"
                onClick={() => {
                  setSelectedColor(c.name);
                  setError('');
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 999,
                  border: selectedColor === c.name ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border-strong)',
                  background: selectedColor === c.name ? 'var(--color-primary-light)' : '#fff',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: c.hex,
                    border: '1px solid rgba(0,0,0,0.15)',
                  }}
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {sizes.length > 0 ? (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs fw-700" style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Select Size:{' '}
              <span className={selectedSize ? 'text-primary' : 'text-muted'}>
                {selectedSize || 'Required'}
              </span>
            </span>
            <Link
              to={`/products/${product.id}`}
              onClick={handleClose}
              className="text-xs text-primary fw-700 flex items-center gap-1"
            >
              <Ruler size={13} /> View Size Guide
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                onClick={() => {
                  setSelectedSize(size);
                  setError('');
                }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {error ? (
        <p className="field-error mb-3" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex gap-2">
        <button type="button" className="btn btn-primary btn-block" onClick={handleConfirm}>
          <ShoppingBag size={16} /> Add to Bag
        </button>
        <Link to={`/products/${product.id}`} className="btn btn-outline" onClick={handleClose}>
          Details
        </Link>
      </div>
    </Modal>
  );
}
