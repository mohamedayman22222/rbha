import { useEffect, useState } from 'react';
import { ClipboardList, Eye, PowerOff, Power } from 'lucide-react';
import * as api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import { formatEGP, statusLabel, statusBadgeClass } from '../../utils/format';

export default function AdminSurveys() {
  const toast = useToast();
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAdminSurveys().then((data) => { setSurveys(data); setLoading(false); });
  }, []);

  async function toggle(survey) {
    const next = survey.status === 'Enabled' ? 'Disabled' : 'Enabled';
    await api.updateSurveyStatus(survey.id, next);
    setSurveys((prev) => prev.map((s) => (s.id === survey.id ? { ...s, status: next } : s)));
    toast.success(next === 'Enabled' ? `تم تفعيل "${survey.title}"` : `تم تعطيل "${survey.title}"`);
  }

  return (
    <div>
      <div className="page-head">
        <div><h1>إدارة الاستبيانات</h1><p>تحكم في الاستبيانات المتاحة للمستخدمين ومزوّديها</p></div>
      </div>

      <div className="card">
        {loading ? <LoadingBlock /> : surveys.length === 0 ? (
          <EmptyState icon={ClipboardList} title="لا توجد استبيانات" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>اسم الاستبيان</th><th>المزوّد</th><th>المكافأة</th><th>التكلفة</th><th>الحالة</th><th>المشاركون</th><th>الإيراد</th><th>إجراءات</th></tr>
              </thead>
              <tbody>
                {surveys.map((s) => (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 700 }}>{s.title}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.provider}</td>
                    <td className="nums">{s.reward} نقطة</td>
                    <td className="nums">{formatEGP(s.cost)}</td>
                    <td><Badge status={s.status} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td className="nums">{s.participants}</td>
                    <td className="nums">{formatEGP(s.revenue)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-icon" title="عرض"><Eye size={16} /></button>
                        <button className="btn btn-ghost btn-icon" title={s.status === 'Enabled' ? 'تعطيل' : 'تفعيل'} onClick={() => toggle(s)}>
                          {s.status === 'Enabled' ? <PowerOff size={16} color="var(--color-danger)" /> : <Power size={16} color="var(--color-primary)" />}
                        </button>
                      </div>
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
