import { Bell, Gift, CircleCheck, Clock3, Info, CheckCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EmptyState } from '../../components/Feedback';

const iconMap = {
  survey: { icon: Bell, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  reward: { icon: Gift, bg: 'var(--color-gold-light)', color: 'var(--color-gold)' },
  withdrawal_approved: { icon: CircleCheck, bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
  withdrawal_pending: { icon: Clock3, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
  system: { icon: Info, bg: 'var(--bg-sunken)', color: 'var(--text-muted)' },
};

export default function Notifications() {
  const { notifications, markNotificationRead, markAllNotificationsRead, unreadCount } = useApp();

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>الإشعارات</h1>
          <p>{unreadCount > 0 ? `لديك ${unreadCount} إشعارات غير مقروءة` : 'لا توجد إشعارات جديدة'}</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-secondary" onClick={markAllNotificationsRead}>
            <CheckCheck size={16} /> تعليم الكل كمقروء
          </button>
        )}
      </div>

      <div className="card">
        {notifications.length === 0 ? (
          <EmptyState icon={Bell} title="لا توجد إشعارات" />
        ) : (
          notifications.map((n) => {
            const cfg = iconMap[n.type] || iconMap.system;
            return (
              <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`} onClick={() => markNotificationRead(n.id)} style={{ cursor: n.read ? 'default' : 'pointer' }}>
                <div className="notif-icon" style={{ background: cfg.bg, color: cfg.color }}>
                  <cfg.icon size={18} />
                </div>
                <div className="notif-body">
                  <div className="t">{n.title}</div>
                  <div className="b">{n.body}</div>
                  <div className="time">{n.time}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
