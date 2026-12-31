import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import {
  SUBCATEGORIES_BY_CATEGORY,
  getDbSnapshot,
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

export default function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: listCategories });
  const existing = getDbSnapshot().products.find((p) => p.id === productId);
  const [images, setImages] = useState(existing?.images || []);
  const [form, setForm] = useState({
    name: existing?.name || '',
    categoryId: existing?.categoryId || 'cat-women',
    subcategory: existing?.subcategory || 'sarees',
    gender: existing?.gender || 'women',
    price: String(existing?.price ?? 0),
    compareAtPrice: String(existing?.compareAtPrice ?? 0),
    stock: String(existing?.stock ?? 0),
    description: existing?.description || '',
    sizes: (existing?.sizes || []).join(', '),
    isActive: existing?.isActive ?? true,
  });

  if (!existing) {
    return <div className="card"><p>Product not found.</p></div>;
  }

  const subOptions =
    SUBCATEGORIES_BY_CATEGORY[form.categoryId] || SUBCATEGORIES_BY_CATEGORY['cat-women'];

  const handleCategoryChange = (nextCategoryId) => {
    const nextSubs = SUBCATEGORIES_BY_CATEGORY[nextCategoryId] || [];
    setForm((prev) => ({
      ...prev,
      categoryId: nextCategoryId,
      subcategory: nextSubs[0]?.value || prev.subcategory,
      gender: inferGender(nextCategoryId, prev.gender),
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      showToast('Please keep at least one product image.', 'error');
      return;
    }
    upsertAdminProduct({
      id: existing.id,
      sku: existing.sku,
      name: form.name,
      categoryId: form.categoryId,
      subcategory: form.subcategory,
      gender: form.gender,
      price: Number(form.price),
      compareAtPrice: Number(form.compareAtPrice),
      stock: Number(form.stock),
      description: form.description,
      images,
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      isActive: form.isActive,
    });
    queryClient.invalidateQueries({ queryKey: ['products'] });
    queryClient.invalidateQueries({ queryKey: ['product', existing.id] });
    showToast(`Updated "${form.name}"`, 'success');
    navigate(ROUTES.ADMIN.PRODUCTS);
  };

  return (
    <div className="page-shell" style={{ maxWidth: 820 }}>
      <div>
        <p className="page-eyebrow">Products</p>
        <h1 className="page-title" style={{ margin: 0 }}>Edit Product ({existing.sku})</h1>
      </div>
      <form onSubmit={handleSave} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="field"><label htmlFor="edit-name">Name</label><input id="edit-name" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="edit-cat">Category</label>
            <select id="edit-cat" className="select" value={form.categoryId} onChange={(e) => handleCategoryChange(e.target.value)}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="edit-sub">Subcategory (menu placement)</label>
            <select id="edit-sub" className="select" value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })}>
              {subOptions.map((sub) => <option key={sub.value} value={sub.value}>{sub.label}</option>)}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="edit-gender">Department</label>
            <select id="edit-gender" className="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="kids">Kids</option>
              <option value="unisex">Unisex</option>
            </select>
          </div>
          <div className="field"><label htmlFor="edit-sizes">Sizes</label><input id="edit-sizes" className="input" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} /></div>
        </div>

        <div className="form-grid-2">
          <div className="field"><label htmlFor="edit-price">Selling Price (&#8377;)</label><input id="edit-price" type="number" className="input" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
          <div className="field"><label htmlFor="edit-mrp">MRP (&#8377;)</label><input id="edit-mrp" type="number" className="input" required value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} /></div>
        </div>

        <div className="field"><label htmlFor="edit-stock">Stock</label><input id="edit-stock" type="number" className="input" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></div>

        <ProductImageManager images={images} onChange={setImages} />

        <div className="field"><label htmlFor="edit-desc">Description</label><textarea id="edit-desc" className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <label className="filter-option">
          <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
          <span>Active (visible on storefront)</span>
        </label>
        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary">Save Changes</button>
          <button type="button" className="btn btn-outline" onClick={() => navigate(ROUTES.ADMIN.PRODUCTS)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
