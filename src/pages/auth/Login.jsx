import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';

export default function Login() {
  const { signIn } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  function validate() {
    const e = {};
    if (!form.email) e.email = 'البريد الإلكتروني مطلوب';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'صيغة البريد الإلكتروني غير صحيحة';
    if (!form.password) e.password = 'كلمة المرور مطلوبة';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await signIn(form.email, form.password);
      toast.success('تم تسجيل الدخول بنجاح');
      navigate(res.role === 'admin' ? '/admin/dashboard' : '/dashboard', { replace: true });
    } catch (err) {
      setApiError(err.message || 'حدث خطأ أثناء تسجيل الدخول');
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
        <h2>تسجيل الدخول</h2>
        <p className="sub">أدخل بياناتك للوصول إلى حسابك ومتابعة أرباحك</p>

        {apiError && <div className="auth-alert">{apiError}</div>}

        <form onSubmit={onSubmit} noValidate>
          <div className="field">
            <label>البريد الإلكتروني</label>
            <div className="input-wrap">
              <Mail size={16} className="input-icon" />
              <input
                className={`input ${errors.email ? 'input-error' : ''}`}
                type="email"
                placeholder="example@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="field">
            <label>كلمة المرور</label>
            <div className="input-wrap">
              <Lock size={16} className="input-icon" />
              <input
                className={`input ${errors.password ? 'input-error' : ''}`}
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{ paddingLeft: 40 }}
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-faint)' }}
                aria-label="إظهار كلمة المرور"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18, marginTop: -6 }}>
            <Link to="/forgot-password" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}>
              نسيت كلمة المرور؟
            </Link>
          </div>

          <button className="btn btn-primary btn-block" disabled={loading}>
            {loading ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : 'تسجيل الدخول'}
          </button>
        </form>

        <p className="auth-foot">ليس لديك حساب؟ <Link to="/register">أنشئ حسابًا جديدًا</Link></p>
      </div>
    </div>
  );
}
