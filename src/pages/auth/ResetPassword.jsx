import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Lock } from 'lucide-react';
import * as api from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function ResetPassword() {
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (form.password.length < 6) e.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    if (form.confirm !== form.password) e.confirm = 'كلمتا المرور غير متطابقتين';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.resetPassword('mock-token', form.password);
      toast.success('تم تحديث كلمة المرور بنجاح');
      navigate('/login', { replace: true });
    } catch (err) {
      setErrors({ password: err.message });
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
        <h2>إعادة تعيين كلمة المرور</h2>
        <p className="sub">أدخل كلمة مرور جديدة لحسابك</p>

        <form onSubmit={onSubmit} noValidate>
          <div className="field">
            <label>كلمة المرور الجديدة</label>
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
            {loading ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : 'تحديث كلمة المرور'}
          </button>
        </form>

        <p className="auth-foot"><Link to="/login">العودة لتسجيل الدخول</Link></p>
      </div>
    </div>
  );
}
