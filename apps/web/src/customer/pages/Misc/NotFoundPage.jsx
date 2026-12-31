import EmptyState from '../../../components/feedback/EmptyState';
export default function NotFoundPage() {
  return (
    <div className="container page-section">
      <EmptyState title="404 — Page not found" description="The page you requested does not exist or may have moved." actionLabel="Back to Home" actionTo="/" />
    </div>
  );
}
