import { useParams } from 'react-router-dom';
import { formatCurrency, formatDateTime } from '@shubamasthu/utils';
import { getDbSnapshot } from '../../../services/mockStore';

export default function PaymentDetailsPage() {
  const { paymentId } = useParams();
  const payment = getDbSnapshot().payments.find((p) => p.id === paymentId);
  if (!payment) return <div className="card"><p>Payment record not found.</p></div>;

  return (
    <div className="page-shell" style={{ maxWidth: 640 }}>
      <h1 className="page-title" style={{ margin: 0 }}>Payment {payment.transactionRef}</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div><strong>Order ID:</strong> {payment.orderId}</div>
        <div><strong>Method:</strong> {payment.method.toUpperCase()}</div>
        <div><strong>Amount:</strong> {formatCurrency(payment.amount)}</div>
        <div><strong>Status:</strong> <span className={`badge ${payment.status === 'paid' ? 'badge-success' : 'badge-warning'}`}>{payment.status}</span></div>
        <div><strong>Created:</strong> {formatDateTime(payment.createdAt)}</div>
      </div>
    </div>
  );
}
