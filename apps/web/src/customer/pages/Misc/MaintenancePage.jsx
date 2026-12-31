import EmptyState from '../../../components/feedback/EmptyState';
export default function MaintenancePage() {
  return (
    <div className="container page-section">
      <EmptyState title="Scheduled Maintenance" description="SHUBAMASTHU is upgrading our store systems. Please check back shortly." actionLabel="Try Home" actionTo="/" />
    </div>
  );
}
