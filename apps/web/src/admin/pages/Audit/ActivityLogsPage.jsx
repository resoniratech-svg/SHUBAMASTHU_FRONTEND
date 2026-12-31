import { formatDateTime } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function ActivityLogsPage() {
  const logs = getDbSnapshot().auditLogs;
  return (
    <div className="page-shell">
      <div>
        <p className="page-eyebrow">Audit</p>
        <h1 className="page-title" style={{ margin: 0 }}>Activity Logs</h1>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Actor</th><th>Action</th><th>Target</th><th>Timestamp</th></tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td><strong>{log.actor}</strong></td>
                <td>{log.action}</td>
                <td>{log.target}</td>
                <td className="text-muted">{formatDateTime(log.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
