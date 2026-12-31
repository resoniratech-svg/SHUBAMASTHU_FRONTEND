import { Link } from 'react-router-dom';

export default function EmptyState({ icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="empty-state">
      {icon ? <div className="empty-state-icon">{icon}</div> : null}
      <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
        {title}
      </h2>
      <p className="page-subtitle" style={{ maxWidth: 460, margin: '0 auto 1.25rem' }}>
        {description}
      </p>
      {actionLabel && actionTo ? (
        <Link to={actionTo} className="btn btn-primary">
          {actionLabel}
        </Link>
      ) : actionLabel && onAction ? (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
