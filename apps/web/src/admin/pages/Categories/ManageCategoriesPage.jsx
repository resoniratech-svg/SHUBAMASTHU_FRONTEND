import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { deleteCategory, getDbSnapshot, toggleCategoryActive, upsertCategory } from '../../../services/mockStore';

export default function ManageCategoriesPage() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState(() => getDbSnapshot().categories);
  const [form, setForm] = useState({ name: '', description: '' });

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Catalog</p>
        <h1 className="page-title" style={{ margin: 0 }}>Manage Categories</h1>
      </div>
      <div className="editorial-grid">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.name}</strong><div className="text-xs text-muted">{c.slug}</div></td>
                  <td><span className={`badge ${c.isActive ? 'badge-success' : 'badge-neutral'}`}>{c.isActive ? 'Active' : 'Hidden'}</span></td>
                  <td>
                    <div className="flex gap-2">
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => { setCategories(toggleCategoryActive(c.id)); showToast('Category visibility updated', 'info'); }}>
                        {c.isActive ? 'Hide' : 'Show'}
                      </button>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => { setCategories(deleteCategory(c.id)); showToast('Category deleted', 'info'); }}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setCategories(upsertCategory(form));
            setForm({ name: '', description: '' });
            showToast('Category created', 'success');
          }}
          className="card"
          style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
        >
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Create Category</h2>
          <div className="field"><label>Name</label><input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="field"><label>Description</label><textarea className="textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Add Category</button>
        </form>
      </div>
    </div>
  );
}
