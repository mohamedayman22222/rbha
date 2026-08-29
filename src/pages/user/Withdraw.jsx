import { useState } from 'react';
import { Banknote, Smartphone, Landmark, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import { formatEGP } from '../../utils/format';

const MIN_WITHDRAWAL = 100;

const methods = [
  { key: 'vodafone', label: 'فودافون كاش', icon: Smartphone },
  { key: 'instapay', label: 'InstaPay', icon: Landmark },
  { key: 'bank', label: 'تحويل بنكي', icon: Landmark },
];

export default function Withdraw() {
  const { user, submitWithdrawal } = useApp();
  const toast = useToast();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('vodafone');
  const [accountDetails, setAccountDetails] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  function validate() {
    const e = {};
    const amt = Number(amount);
    if (!amount || isNaN(amt)) e.amount = 'أدخل قيمة صحيحة';
    else if (amt < MIN_WITHDRAWAL) e.amount = `الحد الأدنى للسحب هو ${formatEGP(MIN_WITHDRAWAL)}`;
    else if (amt > user.balance) e.amount = 'المبلغ أكبر من رصيدك المتاح';
    if (!accountDetails.trim()) e.accountDetails = 'أدخل بيانات الحساب المستلم';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const created = await submitWithdrawal({ amount: Number(amount), method: methods.find((m) => m.key === method).label, accountDetails });
      toast.success('تم إرسال طلب السحب بنجاح');
      setDone(created);
      setAmount('');
      setAccountDetails('');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>طلب سحب</h1>
          <p>اسحب أرباحك المتاحة إلى وسيلتك المفضلة</p>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.3fr', alignItems: 'flex-start' }}>
        <div className="card card-pad">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>الرصيد المتاح</span>
              <strong className="nums">{formatEGP(user.balance)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>الحد الأدنى للسحب</span>
              <strong className="nums">{formatEGP(MIN_WITHDRAWAL)}</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            {done ? (
              <div className="success-box">
                <div className="check-wrap"><CheckCircle2 size={30} /></div>
                <h3>تم إرسال طلبك</h3>
                <p>طلب سحب بقيمة {formatEGP(done.amount)} عبر {done.method} قيد المراجعة الآن</p>
                <button className="btn btn-secondary btn-block" onClick={() => setDone(null)}>إرسال طلب جديد</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label>قيمة السحب</label>
                  <input className={`input ${errors.amount ? 'input-error' : ''}`} type="number" placeholder="0.00"
                    value={amount} onChange={(e) => setAmount(e.target.value)} />
                  {errors.amount && <span className="field-error">{errors.amount}</span>}
                </div>

                <div className="field">
                  <label>وسيلة السحب</label>
                  <div className="grid grid-3">
                    {methods.map((m) => (
                      <div
                        key={m.key}
                        className="card"
                        onClick={() => setMethod(m.key)}
                        style={{
                          cursor: 'pointer', padding: 14, textAlign: 'center',
                          borderColor: method === m.key ? 'var(--color-primary)' : 'var(--border)',
                          background: method === m.key ? 'var(--color-primary-light)' : 'var(--bg-elevated)',
                        }}
                      >
                        <m.icon size={18} style={{ marginBottom: 6, color: method === m.key ? 'var(--color-primary)' : 'var(--text-muted)' }} />
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: method === m.key ? 'var(--color-primary)' : 'var(--text)' }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label>بيانات الحساب المستلم</label>
                  <input className={`input ${errors.accountDetails ? 'input-error' : ''}`} placeholder="رقم المحفظة / رقم الحساب / IBAN"
                    value={accountDetails} onChange={(e) => setAccountDetails(e.target.value)} />
                  {errors.accountDetails && <span className="field-error">{errors.accountDetails}</span>}
                </div>

                <button className="btn btn-primary btn-block" disabled={loading}>
                  {loading ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : <><Banknote size={16} /> إرسال طلب السحب</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
