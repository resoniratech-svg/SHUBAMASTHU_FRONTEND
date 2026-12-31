import { useAuth } from '../../app/providers/AuthProvider';
import AccountSidebar from './AccountSidebar';

export default function AccountShell({ children }) {
  const { user } = useAuth();
  const displayName = user?.name || 'Guest';

  return (
    <div className="myntra-white-page">
      <div className="myntra-account-container">
        <div className="myntra-account-header">
          <h1>Account</h1>
          <span>{displayName}</span>
        </div>
        <div className="myntra-account-grid">
          <AccountSidebar />
          <div className="myntra-account-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
