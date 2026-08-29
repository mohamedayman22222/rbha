import { Inbox } from 'lucide-react';

export function EmptyState({ icon: Icon = Inbox, title = 'لا توجد بيانات', subtitle }) {
  return (
    <div className="empty-state">
      <div className="icon-wrap"><Icon size={26} /></div>
      <h4>{title}</h4>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function LoadingBlock({ label = 'جاري التحميل...' }) {
  return (
    <div className="loading-row">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  );
}

export function Badge({ status, statusLabel, statusBadgeClass, children }) {
  if (children) return <span className="badge badge-neutral">{children}</span>;
  return <span className={`badge ${statusBadgeClass?.[status] || 'badge-neutral'}`}>{statusLabel?.[status] || status}</span>;
}

export function ProgressBar({ value }) {
  return (
    <div className="progress">
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
