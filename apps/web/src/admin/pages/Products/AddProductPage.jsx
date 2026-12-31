import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import {
  SUBCATEGORIES_BY_CATEGORY,
  listCategories,
  upsertAdminProduct,
} from '../../../services/mockStore';
import ProductImageManager from '../../components/ProductImageManager';

function inferGender(categoryId, fallback) {
  if (categoryId === 'cat-men') return 'men';
  if (categoryId === 'cat-women') return 'women';
  if (categoryId === 'cat-kids') return 'kids';
  return fallback || 'women';
}

export default function AddProductPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: listCategories });

  const [images, setImages] = useState(['/images/prod-men-blazer.jpg']);
  const [form, setForm] = useState({
    name: '',
    sku: `SHB-NEW-${Math.floor(100 + Math.random() * 899)}`,
    brand: 'SHUBAMASTHU Tailored',
    categoryId: 'cat-men',
    subcategory: 'blazers',
    gender: 'men',
    material: 'Cotton Blend',
    occasion: 'Formal & Festive',
    price: '2599',
    compareAtPrice: '3499',
    stock: '20',
    description: '',
    sizes: 'S,M,L,XL',
  });

  const subOptions =
    SUBCATEGORIES_BY_CATEGORY[form.categoryId] || SUBCATEGORIES_BY_CATEGORY['cat-women'];

  const handleCategoryChange = (nextCategoryId) => {
    const nextSubs = SUBCATEGORIES_BY_CATEGORY[nextCategoryId] || [];
    setForm((prev) => ({
      ...prev,
      categoryId: nextCategoryId,
      subcategory: nextSubs[0]?.value || '',
      gender: inferGender(nextCategoryId, prev.gender),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      showToast('Please add at least one product image.', 'error');
      return;
    }
    const created = upsertAdminProduct({
      name: form.name,
      sku: form.sku,
      brand: form.brand,
      categoryId: form.categoryId,
      subcategory: form.subcategory,
      gender: form.gender,
      material: form.material,
      occasion: form.occasion,
      price: Number(form.price),
      compareAtPrice: Number(form.compareAtPrice),
      stock: Number(form.stock),
      description: form.description || 'Crafted directly by SHUBAMASTHU.',
      shortDescription: form.description?.slice(0, 80) || 'Signature SHUBAMASTHU garment.',
      images,
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
    });
    queryClient.invalidateQueries({ queryKey: ['products'] });
    showToast(`Published "${created.name}" to storefront`, 'success');
    navigate(ROUTES.ADMIN.PRODUCTS);
  };

  return (
    <div className="page-shell" style={{ maxWidth: 820 }}>
      <div>
        <p className="page-eyebrow">Catalog Management</p>
        <h1 className="page-title" style={{ margin: 0 }}>Add New Product</h1>
        <p className="page-subtitle">
          Choose the exact category and subcategory so the item appears in the right storefront menu immediately.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="prod-name">Product Name</label>
            <input id="prod-name" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Tailored Linen Suit" />
          </div>
          <div className="field">
            <label htmlFor="prod-sku">SKU</label>
            <input id="prod-sku" className="input" required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="prod-cat">Category</label>
            <select id="prod-cat" className="select" value={form.categoryId} onChange={(e) => handleCategoryChange(e.target.value)}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="prod-sub">Subcategory (menu placement)</label>
            <select id="prod-sub" className="select" value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })}>
              {subOptions.map((sub) => <option key={sub.value} value={sub.value}>{sub.label}</option>)}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="prod-gender">Department / Audience</label>
            <select id="prod-gender" className="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kids">Kids</option>
              <option value="unisex">Unisex</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="prod-brand">Brand Collection</label>
            <input id="prod-brand" className="input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="prod-price">Selling Price (&#8377;)</label>
            <input id="prod-price" type="number" className="input" min="1" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="prod-mrp">MRP (&#8377;)</label>
            <input id="prod-mrp" type="number" className="input" min="1" required value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="prod-stock">Initial Stock</label>
            <input id="prod-stock" type="number" className="input" min="0" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="prod-sizes">Sizes (comma separated)</label>
            <input id="prod-sizes" className="input" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
          </div>
        </div>

        <ProductImageManager images={images} onChange={setImages} />

        <div className="field">
          <label htmlFor="prod-desc">Description</label>
          <textarea id="prod-desc" className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe fabric, silhouette, and occasion..." />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary">Save &amp; Publish Product</button>
          <button type="button" className="btn btn-outline" onClick={() => navigate(ROUTES.ADMIN.PRODUCTS)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
