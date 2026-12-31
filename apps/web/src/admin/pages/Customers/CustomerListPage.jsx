import { Link } from 'react-router-dom';
import { formatDate } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function CustomerListPage() {
  const customers = getDbSnapshot().users.filter((u) => u.role === 'customer');
  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Operations</p>
        <h1 className="page-title" style={{ margin: 0 }}>Customers ({customers.length})</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Verified</th><th>Action</th></tr></thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong></td>
                <td>{c.email}</td>
                <td>{c.phone || '—'}</td>
                <td>{formatDate(c.createdAt)}</td>
                <td><span className={`badge ${c.isVerified ? 'badge-success' : 'badge-warning'}`}>{c.isVerified ? 'Yes' : 'Pending'}</span></td>
                <td><Link to={`/admin/customers/${c.id}`} className="btn btn-outline btn-sm">View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
