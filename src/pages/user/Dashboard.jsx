import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Wallet2, Gem, TrendingUp, CalendarDays, ListChecks, ClipboardList,
  Rocket, ArrowLeft, ReceiptText,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { StatCard, MiniBarChart } from '../../components/StatCard';
import { SurveyCard, TaskCard } from '../../components/ItemCards';
import RunItemModal from '../../components/RunItemModal';
import { EmptyState, LoadingBlock } from '../../components/Feedback';
import * as api from '../../services/api';
import { earningsHistory } from '../../data/mockData';
import { formatEGP, formatPoints, formatDate, statusLabel, statusBadgeClass } from '../../utils/format';

export default function Dashboard() {
  const { user, addEarning, transactions } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const [surveys, setSurveys] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [runItem, setRunItem] = useState(null);

  useEffect(() => {
    Promise.all([api.getSurveys(), api.getTasks()]).then(([s, t]) => {
      setSurveys(s.filter((x) => x.status !== 'completed').slice(0, 3));
      setTasks(t.filter((x) => x.status !== 'completed').slice(0, 3));
      setLoading(false);
    });
  }, []);

  async function handleComplete(item) {
    await api.completeSurvey(item.id, item.reward);
    addEarning(item.reward, item.title?.includes('استبيان') || item.questionsCount ? 'مكافأة استبيان' : 'مكافأة مهمة');
    toast.success(`تمت إضافة ${item.reward} نقطة إلى رصيدك`);
  }

  if (!user) return <LoadingBlock />;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>أهلًا بعودتك، {user.name.split(' ')[0]} 👋</h1>
          <p>إليك ملخص أرباحك ونشاطك اليوم</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/surveys')}>
          <Rocket size={16} /> ابدأ الربح
        </button>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 16 }}>
        <StatCard icon={Wallet2} label="الرصيد الحالي" value={formatEGP(user.balance)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" delta="متاح للسحب" />
        <StatCard icon={Gem} label="عدد النقاط" value={formatPoints(user.points)} iconBg="var(--color-gold-light)" iconColor="var(--color-gold)" delta={`= ${formatEGP(user.points * user.pointValue)}`} />
        <StatCard icon={CalendarDays} label="أرباح اليوم" value={formatEGP(user.todayEarnings)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
        <StatCard icon={TrendingUp} label="أرباح هذا الشهر" value={formatEGP(user.monthEarnings)} iconBg="var(--color-primary-light)" iconColor="var(--color-primary)" />
      </div>

      <div className="grid grid-3" style={{ marginBottom: 20 }}>
        <StatCard icon={ReceiptText} label="إجمالي الأرباح" value={formatEGP(user.totalEarnings)} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
        <StatCard icon={ListChecks} label="المهام المكتملة" value={user.completedTasksCount} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
        <StatCard icon={ClipboardList} label="استبيانات متاحة" value={surveys.length} iconBg="var(--bg-sunken)" iconColor="var(--text-muted)" />
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.4fr 1fr', marginBottom: 20 }}>
        <div className="card">
          <div className="card-head">
            <h3>إحصائيات الأرباح (آخر 7 أيام)</h3>
          </div>
          <div className="card-body">
            <MiniBarChart data={earningsHistory} unit=" ج" />
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>آخر العمليات</h3>
            <Link to="/wallet" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}>عرض الكل</Link>
          </div>
          <div className="card-body" style={{ paddingTop: 6, paddingBottom: 6 }}>
            {transactions.slice(0, 4).map((tx) => (
              <div className="tx-row" key={tx.id}>
                <div className="tx-icon" style={{ background: tx.amount >= 0 ? 'var(--color-primary-light)' : 'var(--color-danger-light)', color: tx.amount >= 0 ? 'var(--color-primary)' : 'var(--color-danger)' }}>
                  {tx.amount >= 0 ? <TrendingUp size={16} /> : <Wallet2 size={16} />}
                </div>
                <div className="tx-info">
                  <div className="t">{tx.type}</div>
                  <div className="d">{formatDate(tx.date)} • {tx.time}</div>
                </div>
                <div className={`tx-amount nums ${tx.amount >= 0 ? 'amount-pos' : 'amount-neg'}`}>
                  {tx.amount >= 0 ? '+' : ''}{formatEGP(tx.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-head" style={{ marginBottom: 12 }}>
        <div><h3 style={{ fontSize: 16, fontWeight: 800 }}>الاستبيانات المتاحة</h3></div>
        <Link to="/surveys" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
          عرض الكل <ArrowLeft size={14} />
        </Link>
      </div>
      {loading ? <LoadingBlock /> : surveys.length === 0 ? (
        <EmptyState icon={ClipboardList} title="لا توجد استبيانات متاحة الآن" subtitle="تحقق مرة أخرى لاحقًا" />
      ) : (
        <div className="grid grid-3" style={{ marginBottom: 24 }}>
          {surveys.map((s) => <SurveyCard key={s.id} survey={s} onStart={() => setRunItem(s)} />)}
        </div>
      )}

      <div className="page-head" style={{ marginBottom: 12 }}>
        <div><h3 style={{ fontSize: 16, fontWeight: 800 }}>المهام المقترحة</h3></div>
        <Link to="/tasks" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
          عرض الكل <ArrowLeft size={14} />
        </Link>
      </div>
      {loading ? <LoadingBlock /> : tasks.length === 0 ? (
        <EmptyState icon={ListChecks} title="لا توجد مهام متاحة الآن" />
      ) : (
        <div className="grid grid-3">
          {tasks.map((t) => <TaskCard key={t.id} task={t} onStart={() => setRunItem(t)} />)}
        </div>
      )}

      <RunItemModal open={!!runItem} item={runItem} onClose={() => setRunItem(null)} onComplete={handleComplete} />
    </div>
  );
}
