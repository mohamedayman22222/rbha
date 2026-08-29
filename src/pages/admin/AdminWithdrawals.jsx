import { useEffect, useState } from 'react';
import { Banknote, CheckCircle2, XCircle, BadgeCheck } from 'lucide-react';
import * as api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import { formatEGP, formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function AdminWithdrawals() {
  const toast = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.getAdminWithdrawals().then((data) => { setRows(data); setLoading(false); });
  }, []);

  async function updateStatus(row, status, label) {
    await api.updateWithdrawalStatus(row.id, status);
    setRows((prev) => prev.map((r) => (r.id === row.id ? { ...r, status } : r)));
    toast.success(`${label}: طلب ${row.user}`);
  }

  const filtered = rows.filter((r) => filter === 'all' || r.status === filter);

  return (
    <div>
      <div className="page-head">
        <div><h1>طلبات السحب</h1><p>راجع ووافق على طلبات سحب المستخدمين</p></div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="seg">
          {[['all', 'الكل'], ['Pending', 'قيد الانتظار'], ['Approved', 'تمت الموافقة'], ['Paid', 'تم الدفع'], ['Failed', 'فشل']].map(([k, l]) => (
            <button key={k} className={filter === k ? 'active' : ''} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="card">
        {loading ? <LoadingBlock /> : filtered.length === 0 ? (
          <EmptyState icon={Banknote} title="لا توجد طلبات سحب مطابقة" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>المستخدم</th><th>المبلغ</th><th>الوسيلة</th><th>التاريخ</th><th>الحالة</th><th>رقم العملية</th><th>إجراءات</th></tr></thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 700 }}>{r.user}</td>
                    <td className="nums">{formatEGP(r.amount)}</td>
                    <td>{r.method}</td>
                    <td>{formatDate(r.date)}</td>
                    <td><Badge status={r.status} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td className="nums" style={{ color: 'var(--text-faint)' }}>{r.txId}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {r.status === 'Pending' && (
                          <>
                            <button className="btn btn-ghost btn-icon" title="موافقة" onClick={() => updateStatus(r, 'Approved', 'تمت الموافقة على')}>
                              <CheckCircle2 size={16} color="var(--color-primary)" />
                            </button>
                            <button className="btn btn-ghost btn-icon" title="رفض" onClick={() => updateStatus(r, 'Failed', 'تم رفض')}>
                              <XCircle size={16} color="var(--color-danger)" />
                            </button>
                          </>
                        )}
                        {r.status === 'Approved' && (
                          <button className="btn btn-ghost btn-icon" title="تعليم كمدفوع" onClick={() => updateStatus(r, 'Paid', 'تم تعليم كمدفوع')}>
                            <BadgeCheck size={16} color="var(--color-gold)" />
                          </button>
                        )}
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
