import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet2, Clock3, TrendingUp, ArrowDownCircle, Receipt } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/StatCard';
import { EmptyState, Badge } from '../../components/Feedback';
import { formatEGP, formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function Wallet() {
  const { user, transactions } = useApp();
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = transactions.filter((t) => statusFilter === 'all' || t.status === statusFilter);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>المحفظة</h1>
          <p>تابع رصيدك وسجل معاملاتك المالية</p>
        </div>
        <Link to="/withdraw" className="btn btn-primary"><ArrowDownCircle size={16} /> طلب سحب</Link>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={Wallet2} label="Available Balance" value={formatEGP(user.balance)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={Clock3} label="Pending Balance" value={formatEGP(user.pendingBalance)} iconBg="var(--color-warning-light)" iconColor="var(--color-warning)" />
        <StatCard icon={TrendingUp} label="Total Earnings" value={formatEGP(user.totalEarnings)} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
        <StatCard icon={Receipt} label="Total Withdrawals" value={formatEGP(user.totalWithdrawals)} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
      </div>

      <div className="card">
        <div className="card-head">
          <h3>سجل المعاملات</h3>
          <select className="select" style={{ width: 160 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">كل الحالات</option>
            <option value="Completed">مكتمل</option>
            <option value="Pending">قيد الانتظار</option>
            <option value="Failed">فشل</option>
          </select>
        </div>
        {filtered.length === 0 ? (
          <EmptyState icon={Receipt} title="لا توجد معاملات" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>النوع</th><th>المبلغ</th><th>التاريخ</th><th>الوقت</th><th>الحالة</th><th>رقم العملية</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.type}</td>
                    <td className={`nums ${tx.amount >= 0 ? 'amount-pos' : 'amount-neg'}`}>{tx.amount >= 0 ? '+' : ''}{formatEGP(tx.amount)}</td>
                    <td>{formatDate(tx.date)}</td>
                    <td className="nums">{tx.time}</td>
                    <td><Badge status={tx.status} statusLabel={statusLabel} statusBadgeClass={statusBadgeClass} /></td>
                    <td className="nums" style={{ color: 'var(--text-faint)' }}>{tx.id}</td>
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
