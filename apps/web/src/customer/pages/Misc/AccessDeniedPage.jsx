import EmptyState from '../../../components/feedback/EmptyState';
export default function AccessDeniedPage() {
  return (
    <div className="container page-section">
      <EmptyState title="Access Denied" description="You do not have permission to view this section. Please sign in with an authorized account." actionLabel="Go Home" actionTo="/" />
    </div>
  );
}
