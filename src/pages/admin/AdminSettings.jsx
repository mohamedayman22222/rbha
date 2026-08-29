import { useState } from 'react';
import { Save } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const DEFAULTS = {
  platformName: 'ربحة',
  currency: 'EGP',
  pointsConversion: '0.05',
  minWithdrawal: '100',
  referralReward: '50',
  surveyEnabled: true,
  notificationsEnabled: true,
};

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('rp_admin_settings'));
    return saved ? { ...DEFAULTS, ...saved } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export default function AdminSettings() {
  const toast = useToast();
  const [form, setForm] = useState(loadSettings);
  const [saving, setSaving] = useState(false);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function save(ev) {
    ev.preventDefault();
    setSaving(true);
    setTimeout(() => {
      localStorage.setItem('rp_admin_settings', JSON.stringify(form));
      setSaving(false);
      toast.success('تم حفظ إعدادات المنصة بنجاح');
    }, 500);
  }

  return (
    <div>
      <div className="page-head">
        <div><h1>إعدادات المنصة</h1><p>القيم الأساسية للتحويل والسحب والإحالات</p></div>
      </div>

      <form onSubmit={save}>
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-head"><h3>الإعدادات العامة</h3></div>
          <div className="card-body">
            <div className="grid grid-2">
              <div className="field">
                <label>اسم المنصة</label>
                <input className="input" value={form.platformName} onChange={(e) => set('platformName', e.target.value)} />
              </div>
              <div className="field">
                <label>العملة</label>
                <select className="select" value={form.currency} onChange={(e) => set('currency', e.target.value)}>
                  <option value="EGP">جنيه مصري (EGP)</option>
                  <option value="USD">دولار أمريكي (USD)</option>
                </select>
              </div>
              <div className="field">
                <label>معدل تحويل النقاط (قيمة النقطة الواحدة)</label>
                <input className="input nums" type="number" step="0.01" value={form.pointsConversion} onChange={(e) => set('pointsConversion', e.target.value)} />
              </div>
              <div className="field">
                <label>الحد الأدنى للسحب</label>
                <input className="input nums" type="number" value={form.minWithdrawal} onChange={(e) => set('minWithdrawal', e.target.value)} />
              </div>
              <div className="field">
                <label>مكافأة الإحالة (نقاط)</label>
                <input className="input nums" type="number" value={form.referralReward} onChange={(e) => set('referralReward', e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-head"><h3>إعدادات الاستبيانات والإشعارات</h3></div>
          <div className="card-body">
            <div className="settings-row">
              <div><div className="label">تفعيل الاستبيانات الجديدة تلقائيًا</div><div className="hint">إتاحة الاستبيانات فور إضافتها من المزوّدين</div></div>
              <label className="switch">
                <input type="checkbox" checked={form.surveyEnabled} onChange={(e) => set('surveyEnabled', e.target.checked)} />
                <span className="track" />
              </label>
            </div>
            <div className="settings-row">
              <div><div className="label">إشعارات النظام</div><div className="hint">إرسال إشعارات للمستخدمين عند التحديثات</div></div>
              <label className="switch">
                <input type="checkbox" checked={form.notificationsEnabled} onChange={(e) => set('notificationsEnabled', e.target.checked)} />
                <span className="track" />
              </label>
            </div>
          </div>
        </div>

        <button className="btn btn-primary" disabled={saving}>
          {saving ? 'جاري الحفظ...' : <><Save size={16} /> حفظ الإعدادات</>}
        </button>
      </form>
    </div>
  );
}
