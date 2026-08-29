import { useEffect, useState } from 'react';
import { ClipboardList, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { SurveyCard } from '../../components/ItemCards';
import { EmptyState, LoadingBlock } from '../../components/Feedback';
import RunItemModal from '../../components/RunItemModal';
import * as api from '../../services/api';

const filters = [
  { key: 'all', label: 'الكل' },
  { key: 'available', label: 'متاح' },
  { key: 'in_progress', label: 'قيد التنفيذ' },
  { key: 'completed', label: 'مكتمل' },
];

export default function Surveys() {
  const { addEarning } = useApp();
  const toast = useToast();
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [runItem, setRunItem] = useState(null);

  useEffect(() => {
    api.getSurveys().then((data) => { setSurveys(data); setLoading(false); });
  }, []);

  async function handleComplete(item) {
    await api.completeSurvey(item.id, item.reward);
    setSurveys((prev) => prev.map((s) => (s.id === item.id ? { ...s, status: 'completed', progress: 100 } : s)));
    addEarning(item.reward, 'مكافأة استبيان');
    toast.success(`تمت إضافة ${item.reward} نقطة إلى رصيدك`);
  }

  const filtered = surveys
    .filter((s) => filter === 'all' || s.status === filter)
    .filter((s) => s.title.includes(query) || s.description.includes(query));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>الاستبيانات</h1>
          <p>أكمل الاستبيانات المتاحة واكسب النقاط فورًا</p>
        </div>
      </div>

      <div className="card card-pad" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        <div className="input-wrap" style={{ flex: 1, minWidth: 200 }}>
          <Search size={16} className="input-icon" />
          <input className="input" placeholder="ابحث عن استبيان..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="seg">
          {filters.map((f) => (
            <button key={f.key} className={filter === f.key ? 'active' : ''} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <LoadingBlock label="جاري تحميل الاستبيانات..." /> : filtered.length === 0 ? (
        <EmptyState icon={ClipboardList} title="لا توجد استبيانات مطابقة" subtitle="جرّب تغيير الفلتر أو كلمة البحث" />
      ) : (
        <div className="grid grid-3">
          {filtered.map((s) => <SurveyCard key={s.id} survey={s} onStart={() => setRunItem(s)} />)}
        </div>
      )}

      <RunItemModal open={!!runItem} item={runItem} onClose={() => setRunItem(null)} onComplete={handleComplete} />
    </div>
  );
}
