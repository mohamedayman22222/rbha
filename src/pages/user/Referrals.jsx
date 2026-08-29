import { useEffect, useState } from 'react';
import { Copy, Users, UserCheck, Gem, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { StatCard } from '../../components/StatCard';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import * as api from '../../services/api';
import { formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function Referrals() {
  const { user } = useApp();
  const toast = useToast();
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const link = `https://rewardsplatform.eg/join?ref=${user.referralCode}`;

  useEffect(() => {
    api.getReferrals().then((data) => { setReferrals(data); setLoading(false); });
  }, []);

  function handleCopy() {
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    toast.success('تم نسخ رابط الإحالة');
    setTimeout(() => setCopied(false), 2000);
  }

  const active = referrals.filter((r) => r.status === 'Active').length;
  const earnings = referrals.reduce((s, r) => s + r.reward, 0);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>الإحالات</h1>
          <p>ادعُ أصدقاءك واكسب مكافآت عن كل إحالة نشطة</p>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, display: 'block' }}>رابط الإحالة الخاص بك</label>
        <div className="copy-field">
          <input className="input nums" readOnly value={link} />
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'تم النسخ' : 'نسخ'}
          </button>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginBottom: 24 }}>
        <StatCard icon={Users} label="إجمالي الإحالات" value={referrals.length} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={UserCheck} label="إحالات نشطة" value={active} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={Gem} label="أرباح الإحالة" value={`${earnings} نقطة`} iconBg="var(--color-gold-light)" iconColor="var(--color-gold)" />
      </div>

      <div className="card">
        <div className="card-head"><h3>سجل الإحالات</h3></div>
        {loading ? <LoadingBlock /> : referrals.length === 0 ? (
          <EmptyState icon={Users} title="لم تقم بإحالة أي شخص بعد" subtitle="شارك رابطك مع أصدقائك لتبدأ الكسب" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>المستخدم</th><th>التاريخ</th><th>الحالة</th><th>المكافأة</th></tr></thead>
              <tbody>
                {referrals.map((r) => (
                  <tr key={r.id}>
                    <td>{r.user}</td>
                    <td>{formatDate(r.date)}</td>
                    <td><Badge status={r.status} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td className="nums">{r.reward > 0 ? `${r.reward} نقطة` : '—'}</td>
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
