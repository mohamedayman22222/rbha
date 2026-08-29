import { useEffect, useState } from 'react';
import { Receipt } from 'lucide-react';
import * as api from '../../services/api';
import { adminUsers } from '../../data/mockData';
import { EmptyState, LoadingBlock, Badge } from '../../components/Feedback';
import { formatEGP, formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function AdminTransactions() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTransactions().then((data) => {
      const withUsers = data.map((tx, i) => ({ ...tx, user: adminUsers[i % adminUsers.length].name }));
      setRows(withUsers);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <div className="page-head">
        <div><h1>المعاملات</h1><p>جميع المعاملات المالية على مستوى المنصة</p></div>
      </div>

      <div className="card">
        {loading ? <LoadingBlock /> : rows.length === 0 ? (
          <EmptyState icon={Receipt} title="لا توجد معاملات" />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>المستخدم</th><th>النوع</th><th>المبلغ</th><th>التاريخ</th><th>الحالة</th><th>رقم العملية</th></tr></thead>
              <tbody>
                {rows.map((tx) => (
                  <tr key={tx.id}>
                    <td style={{ fontWeight: 700 }}>{tx.user}</td>
                    <td>{tx.type}</td>
                    <td className={`nums ${tx.amount >= 0 ? 'amount-pos' : 'amount-neg'}`}>{tx.amount >= 0 ? '+' : ''}{formatEGP(tx.amount)}</td>
                    <td>{formatDate(tx.date)}</td>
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
