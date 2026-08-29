import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, User, Mail, Lock, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';

export default function Register() {
  const { signUp } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'الاسم مطلوب';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'صيغة البريد الإلكتروني غير صحيحة';
    if (!/^[\d+\s]{8,}$/.test(form.phone)) e.phone = 'رقم الهاتف غير صحيح';
    if (form.password.length < 6) e.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    if (form.confirm !== form.password) e.confirm = 'كلمتا المرور غير متطابقتين';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await signUp(form);
      toast.success('تم إنشاء الحساب بنجاح، أهلًا بك 🎉');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setApiError(err.message || 'حدث خطأ أثناء إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card fade-up">
        <div className="auth-brand">
          <div className="logo-mark"><Wallet size={20} /></div>
          <strong>ربحة</strong>
        </div>
        <h2>إنشاء حساب جديد</h2>
        <p className="sub">ابدأ رحلة الربح من الاستبيانات والمهام اليومية</p>

        {apiError && <div className="auth-alert">{apiError}</div>}

        <form onSubmit={onSubmit} noValidate>
          <div className="field">
            <label>الاسم الكامل</label>
            <div className="input-wrap">
              <User size={16} className="input-icon" />
              <input className={`input ${errors.name ? 'input-error' : ''}`} placeholder="اكتب اسمك بالكامل"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field">
            <label>البريد الإلكتروني</label>
            <div className="input-wrap">
              <Mail size={16} className="input-icon" />
              <input className={`input ${errors.email ? 'input-error' : ''}`} type="email" placeholder="example@email.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="field">
            <label>رقم الهاتف</label>
            <div className="input-wrap">
              <Phone size={16} className="input-icon" />
              <input className={`input ${errors.phone ? 'input-error' : ''}`} placeholder="01xxxxxxxxx"
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label>كلمة المرور</label>
            <div className="input-wrap">
              <Lock size={16} className="input-icon" />
              <input className={`input ${errors.password ? 'input-error' : ''}`} type="password" placeholder="••••••••"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="field">
            <label>تأكيد كلمة المرور</label>
            <div className="input-wrap">
              <Lock size={16} className="input-icon" />
              <input className={`input ${errors.confirm ? 'input-error' : ''}`} type="password" placeholder="••••••••"
                value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
            </div>
            {errors.confirm && <span className="field-error">{errors.confirm}</span>}
          </div>

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : 'إنشاء الحساب'}
          </button>
        </form>

        <p className="auth-foot">لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link></p>
      </div>
    </div>
  );
}
