import { useEffect, useState } from 'react';
import { ListChecks, PowerOff, Power } from 'lucide-react';
import * as api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import { statusLabel, statusBadgeClass } from '../../utils/format';

export default function AdminTasks() {
  const toast = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTasks().then((data) => {
      setTasks(data.map((t) => ({ ...t, enabled: t.status !== 'completed' })));
      setLoading(false);
    });
  }, []);

  function toggle(task) {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, enabled: !t.enabled } : t)));
    toast.success(task.enabled ? `تم تعطيل "${task.title}"` : `تم تفعيل "${task.title}"`);
  }

  return (
    <div>
      <div className="page-head">
        <div><h1>إدارة المهام</h1><p>تحكم في المهام والعروض الرقمية المتاحة للمستخدمين</p></div>
      </div>

      <div className="card">
        {loading ? <LoadingBlock /> : tasks.length === 0 ? (
          <EmptyState icon={ListChecks} title="لا توجد مهام" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>اسم المهمة</th><th>النوع</th><th>المكافأة</th><th>الوقت المتوقع</th><th>الحالة</th><th>إجراءات</th></tr></thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id}>
                    <td style={{ fontWeight: 700 }}>{t.title}</td>
                    <td><span className="badge badge-neutral">{t.type}</span></td>
                    <td className="nums">{t.reward} نقطة</td>
                    <td className="nums">{t.time} دقائق</td>
                    <td><Badge status={t.enabled ? 'Enabled' : 'Disabled'} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td>
                      <button className="btn btn-ghost btn-icon" title={t.enabled ? 'تعطيل' : 'تفعيل'} onClick={() => toggle(t)}>
                        {t.enabled ? <PowerOff size={16} color="var(--color-danger)" /> : <Power size={16} color="var(--color-primary)" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
