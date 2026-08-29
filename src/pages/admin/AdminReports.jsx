import { useEffect, useState } from 'react';
import { BarChart3, Users2, ClipboardCheck } from 'lucide-react';
import * as api from '../../services/api';
import { MiniBarChart } from '../../components/StatCard';
import { LoadingBlock } from '../../components/Feedback';
import { revenueTrend, earningsHistory } from '../../data/mockData';
import { formatEGP, formatPoints } from '../../utils/format';

export default function AdminReports() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.getAdminStats().then(setStats);
  }, []);

  if (!stats) return <LoadingBlock label="جاري تحميل التقارير..." />;

  return (
    <div>
      <div className="page-head">
        <div><h1>التقارير</h1><p>تحليل الأداء المالي ونشاط المستخدمين</p></div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 20 }}>
        <div className="card">
          <div className="card-head"><h3><BarChart3 size={16} style={{ verticalAlign: '-3px' }} /> إيرادات المنصة الشهرية (ألف ج.م)</h3></div>
          <div className="card-body"><MiniBarChart data={revenueTrend} unit="ك" /></div>
        </div>
        <div className="card">
          <div className="card-head"><h3><ClipboardCheck size={16} style={{ verticalAlign: '-3px' }} /> متوسط أرباح المستخدمين اليومية</h3></div>
          <div className="card-body"><MiniBarChart data={earningsHistory} unit=" ج" /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><h3><Users2 size={16} style={{ verticalAlign: '-3px' }} /> ملخص عام</h3></div>
        <div className="card-body">
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                <tr><td>إجمالي المستخدمين</td><td className="nums">{formatPoints(stats.totalUsers)}</td></tr>
                <tr><td>المستخدمون النشطون</td><td className="nums">{formatPoints(stats.activeUsers)}</td></tr>
                <tr><td>إجمالي الأرباح المدفوعة للمستخدمين</td><td className="nums">{formatEGP(stats.totalUserEarnings)}</td></tr>
                <tr><td>إجمالي إيرادات المنصة</td><td className="nums">{formatEGP(stats.platformRevenue)}</td></tr>
                <tr><td>صافي الربح</td><td className="nums" style={{ color: 'var(--color-primary)', fontWeight: 800 }}>{formatEGP(stats.netProfit)}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
