import { useEffect, useState } from 'react';
import {
  Users, UserCheck, ClipboardList, CheckSquare, ListChecks,
  Banknote, Coins, TrendingUp, PiggyBank,
} from 'lucide-react';
import { StatCard, MiniBarChart } from '../../components/StatCard';
import { LoadingBlock } from '../../components/Feedback';
import * as api from '../../services/api';
import { revenueTrend } from '../../data/mockData';
import { formatEGP, formatPoints } from '../../utils/format';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.getAdminStats().then(setStats);
  }, []);

  if (!stats) return <LoadingBlock label="جاري تحميل الإحصائيات..." />;

  return (
    <div>
      <div className="page-head">
        <div><h1>نظرة عامة على المنصة</h1><p>مؤشرات الأداء الرئيسية لحظة بلحظة</p></div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 16 }}>
        <StatCard icon={Users} label="Total Users" value={formatPoints(stats.totalUsers)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={UserCheck} label="Active Users" value={formatPoints(stats.activeUsers)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={ClipboardList} label="Total Surveys" value={stats.totalSurveys} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
        <StatCard icon={CheckSquare} label="Completed Surveys" value={formatPoints(stats.completedSurveys)} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={ListChecks} label="Total Tasks" value={stats.totalTasks} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
        <StatCard icon={Banknote} label="Total Withdrawals" value={formatPoints(stats.totalWithdrawals)} iconBg="var(--color-warning-light)" iconColor="var(--color-warning)" />
        <StatCard icon={Coins} label="Total User Earnings" value={formatEGP(stats.totalUserEarnings)} iconBg="var(--color-gold-light)" iconColor="var(--color-gold)" />
        <StatCard icon={PiggyBank} label="Net Profit" value={formatEGP(stats.netProfit)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <div className="card">
          <div className="card-head"><h3>اتجاه إيرادات المنصة (آخر 6 أشهر)</h3></div>
          <div className="card-body"><MiniBarChart data={revenueTrend} unit="ك" /></div>
        </div>
        <div className="card">
          <div className="card-head"><h3>إيراد المنصة</h3></div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Platform Revenue</span>
              <strong className="nums">{formatEGP(stats.platformRevenue)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>User Earnings Paid Out</span>
              <strong className="nums" style={{ color: 'var(--color-danger)' }}>-{formatEGP(stats.totalUserEarnings)}</strong>
            </div>
            <div style={{ borderTop: '1px dashed var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13.5, fontWeight: 700 }}>Net Profit</span>
              <strong className="nums" style={{ color: 'var(--color-primary)', fontSize: 17 }}><TrendingUp size={15} style={{ verticalAlign: '-2px' }} /> {formatEGP(stats.netProfit)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
