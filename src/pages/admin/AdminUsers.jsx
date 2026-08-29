import { useEffect, useState } from 'react';
import { Users, Eye, Ban, CheckCircle2, Search } from 'lucide-react';
import * as api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import Modal from '../../components/Modal';
import { formatEGP, formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function AdminUsers() {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [viewUser, setViewUser] = useState(null);

  useEffect(() => {
    api.getAdminUsers().then((data) => { setUsers(data); setLoading(false); });
  }, []);

  async function toggleStatus(user) {
    const next = user.status === 'Suspended' ? 'Active' : 'Suspended';
    await api.updateUserStatus(user.id, next);
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, status: next } : u)));
    toast.success(next === 'Suspended' ? `تم إيقاف ${user.name}` : `تم تفعيل ${user.name}`);
  }

  const filtered = users.filter((u) => u.name.includes(query) || u.email.includes(query));

  return (
    <div>
      <div className="page-head">
        <div><h1>إدارة المستخدمين</h1><p>{users.length} مستخدم مسجل على المنصة</p></div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="input-wrap">
          <Search size={16} className="input-icon" />
          <input className="input" placeholder="ابحث بالاسم أو البريد الإلكتروني..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <LoadingBlock /> : filtered.length === 0 ? (
          <EmptyState icon={Users} title="لا يوجد مستخدمون مطابقون" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>المستخدم</th><th>البريد الإلكتروني</th><th>الرصيد</th><th>المهام المكتملة</th><th>الأرباح</th><th>الحالة</th><th>تاريخ الانضمام</th><th>إجراءات</th></tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 700 }}>{u.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                    <td className="nums">{formatEGP(u.balance)}</td>
                    <td className="nums">{u.completedTasks}</td>
                    <td className="nums">{formatEGP(u.earnings)}</td>
                    <td><Badge status={u.status} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td>{formatDate(u.joinDate)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-icon" title="عرض" onClick={() => setViewUser(u)}><Eye size={16} /></button>
                        <button className="btn btn-ghost btn-icon" title={u.status === 'Suspended' ? 'تفعيل' : 'إيقاف'} onClick={() => toggleStatus(u)}>
                          {u.status === 'Suspended' ? <CheckCircle2 size={16} color="var(--color-primary)" /> : <Ban size={16} color="var(--color-danger)" />}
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

      <Modal open={!!viewUser} onClose={() => setViewUser(null)} title="بيانات المستخدم">
        {viewUser && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
            <Row label="الاسم" value={viewUser.name} />
            <Row label="البريد الإلكتروني" value={viewUser.email} />
            <Row label="الرصيد" value={formatEGP(viewUser.balance)} />
            <Row label="إجمالي الأرباح" value={formatEGP(viewUser.earnings)} />
            <Row label="المهام المكتملة" value={viewUser.completedTasks} />
            <Row label="تاريخ الانضمام" value={formatDate(viewUser.joinDate)} />
            <Row label="الحالة" value={statusLabel[viewUser.status]} />
          </div>
        )}
      </Modal>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
