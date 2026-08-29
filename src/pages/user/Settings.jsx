import { useState } from 'react';
import { Sun, Moon, Pencil, KeyRound, ShieldCheck, LogIn } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';

export default function Settings() {
  const { theme, toggleTheme } = useApp();
  const toast = useToast();
  const [emailNotif, setEmailNotif] = useState(() => localStorage.getItem('rp_email_notif') !== 'false');
  const [pushNotif, setPushNotif] = useState(() => localStorage.getItem('rp_push_notif') !== 'false');

  function handleToggle(setter, key, value, label) {
    setter(value);
    localStorage.setItem(key, String(value));
    toast.success(`تم ${value ? 'تفعيل' : 'إيقاف'} ${label}`);
  }

  return (
    <div>
      <div className="page-head">
        <div><h1>الإعدادات</h1><p>تحكم في مظهر التطبيق وتفضيلاتك</p></div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-head"><h3>المظهر</h3></div>
        <div className="card-body">
          <div className="settings-row">
            <div>
              <div className="label">وضع العرض</div>
              <div className="hint">اختر بين الوضع الفاتح والداكن</div>
            </div>
            <div className="seg">
              <button className={theme === 'light' ? 'active' : ''} onClick={() => theme !== 'light' && toggleTheme()}><Sun size={15} /> فاتح</button>
              <button className={theme === 'dark' ? 'active' : ''} onClick={() => theme !== 'dark' && toggleTheme()}><Moon size={15} /> داكن</button>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-head"><h3>الحساب</h3></div>
        <div className="card-body">
          <div className="settings-row">
            <div><div className="label">تعديل الملف الشخصي</div><div className="hint">تحديث اسمك ورقم هاتفك وبلدك</div></div>
            <a href="/profile" className="btn btn-secondary btn-sm"><Pencil size={14} /> تعديل</a>
          </div>
          <div className="settings-row">
            <div><div className="label">تغيير كلمة المرور</div><div className="hint">حافظ على أمان حسابك بتحديث كلمة المرور دوريًا</div></div>
            <a href="/profile" className="btn btn-secondary btn-sm"><KeyRound size={14} /> تغيير</a>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-head"><h3>الإشعارات</h3></div>
        <div className="card-body">
          <div className="settings-row">
            <div><div className="label">إشعارات البريد الإلكتروني</div><div className="hint">استقبل تحديثات الاستبيانات والسحب عبر البريد</div></div>
            <label className="switch">
              <input type="checkbox" checked={emailNotif} onChange={(e) => handleToggle(setEmailNotif, 'rp_email_notif', e.target.checked, 'إشعارات البريد الإلكتروني')} />
              <span className="track" />
            </label>
          </div>
          <div className="settings-row">
            <div><div className="label">الإشعارات الفورية</div><div className="hint">استقبل إشعارات فورية على جهازك</div></div>
            <label className="switch">
              <input type="checkbox" checked={pushNotif} onChange={(e) => handleToggle(setPushNotif, 'rp_push_notif', e.target.checked, 'الإشعارات الفورية')} />
              <span className="track" />
            </label>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><h3>الأمان</h3></div>
        <div className="card-body">
          <div className="settings-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <LogIn size={16} style={{ color: 'var(--text-muted)' }} />
              <div><div className="label">تسجيل الدخول الأخير</div><div className="hint">القاهرة، مصر • اليوم 09:40 ص</div></div>
            </div>
            <span className="badge badge-success"><ShieldCheck size={13} /> آمن</span>
          </div>
        </div>
      </div>
    </div>
  );
}
