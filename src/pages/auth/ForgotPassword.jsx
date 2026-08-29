import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import * as api from '../../services/api';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(ev) {
    ev.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }
    setLoading(true);
    try {
      await api.forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.message);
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

        {!sent ? (
          <>
            <h2>نسيت كلمة المرور؟</h2>
            <p className="sub">أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة التعيين</p>
            {error && <div className="auth-alert">{error}</div>}
            <form onSubmit={onSubmit} noValidate>
              <div className="field">
                <label>البريد الإلكتروني</label>
                <div className="input-wrap">
                  <Mail size={16} className="input-icon" />
                  <input className="input" type="email" placeholder="example@email.com"
                    value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <button className="btn btn-primary btn-block" disabled={loading}>
                {loading ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : 'إرسال رابط إعادة التعيين'}
              </button>
            </form>
          </>
        ) : (
          <div className="success-box">
            <div className="check-wrap"><CheckCircle2 size={30} /></div>
            <h3>تم إرسال الرابط</h3>
            <p>تحقق من بريدك الإلكتروني {email} لإعادة تعيين كلمة المرور</p>
            <button className="btn btn-secondary btn-block" onClick={() => navigate('/reset-password')}>
              متابعة إلى صفحة إعادة التعيين
            </button>
          </div>
        )}

        <p className="auth-foot">
          <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowRight size={14} /> العودة لتسجيل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
}
