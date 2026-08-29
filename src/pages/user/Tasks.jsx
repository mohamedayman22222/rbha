import { useEffect, useState } from 'react';
import { ListChecks, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { TaskCard } from '../../components/ItemCards';
import { EmptyState, LoadingBlock } from '../../components/Feedback';
import RunItemModal from '../../components/RunItemModal';
import * as api from '../../services/api';

const types = ['الكل', 'Surveys', 'Market Research', 'Digital Tasks', 'Offers'];

export default function Tasks() {
  const { addEarning } = useApp();
  const toast = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState('الكل');
  const [query, setQuery] = useState('');
  const [runItem, setRunItem] = useState(null);

  useEffect(() => {
    api.getTasks().then((data) => { setTasks(data); setLoading(false); });
  }, []);

  async function handleComplete(item) {
    await api.completeTask(item.id, item.reward);
    setTasks((prev) => prev.map((t) => (t.id === item.id ? { ...t, status: 'completed' } : t)));
    addEarning(item.reward, 'مكافأة مهمة');
    toast.success(`تمت إضافة ${item.reward} نقطة إلى رصيدك`);
  }

  const filtered = tasks
    .filter((t) => type === 'الكل' || t.type === type)
    .filter((t) => t.title.includes(query));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>المهام</h1>
          <p>أنواع متعددة من المهام الرقمية والعروض بمكافآت فورية</p>
        </div>
      </div>

      <div className="card card-pad" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        <div className="input-wrap" style={{ flex: 1, minWidth: 200 }}>
          <Search size={16} className="input-icon" />
          <input className="input" placeholder="ابحث عن مهمة..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="select" style={{ width: 190 }} value={type} onChange={(e) => setType(e.target.value)}>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {loading ? <LoadingBlock label="جاري تحميل المهام..." /> : filtered.length === 0 ? (
        <EmptyState icon={ListChecks} title="لا توجد مهام مطابقة" subtitle="جرّب تغيير نوع المهمة أو كلمة البحث" />
      ) : (
        <div className="grid grid-3">
          {filtered.map((t) => <TaskCard key={t.id} task={t} onStart={() => setRunItem(t)} />)}
        </div>
      )}

      <RunItemModal open={!!runItem} item={runItem} onClose={() => setRunItem(null)} onComplete={handleComplete} />
    </div>
  );
}
