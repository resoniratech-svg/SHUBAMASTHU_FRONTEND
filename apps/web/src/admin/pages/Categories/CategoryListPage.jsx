import { useState } from 'react';
import { useToast } from '../../../app/providers/ToastProvider';
import { getDbSnapshot, upsertCategory } from '../../../services/mockStore';

export default function CategoryListPage() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState(() => getDbSnapshot().categories);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const updated = upsertCategory({ name, description });
    setCategories(updated);
    setName('');
    setDescription('');
    showToast(`Category "${name}" added`, 'success');
  };

  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Catalog</p>
        <h1 className="page-title" style={{ margin: 0 }}>Categories ({categories.length})</h1>
      </div>
      <div className="editorial-grid">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Category</th><th>Slug</th><th>Status</th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={c.imageUrl} alt={c.name} className="table-thumb" />
                      <strong>{c.name}</strong>
                    </div>
                  </td>
                  <td>{c.slug}</td>
                  <td><span className="badge badge-success">{c.isActive ? 'Active' : 'Hidden'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form onSubmit={handleAdd} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Add Category</h2>
          <div className="field"><label>Name</label><input className="input" required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="field"><label>Description</label><textarea className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} /></div>
          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Save Category</button>
        </form>
      </div>
    </div>
  );
}
