import { useState } from 'react';
import { Mail, Phone, MapPin, CalendarDays, Pencil, KeyRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/Modal';
import * as api from '../../services/api';
import { formatDate } from '../../utils/format';

export default function Profile() {
  const { user, setUser } = useApp();
  const toast = useToast();
  const [editOpen, setEditOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [form, setForm] = useState({ name: user.name, phone: user.phone, country: user.country });
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirm: '' });
  const [saving, setSaving] = useState(false);
  const [pwError, setPwError] = useState('');

  const initials = user.name.trim().split(' ').slice(0, 2).map((s) => s[0]).join('');

  async function saveProfile(ev) {
    ev.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateProfile(form);
      setUser((u) => ({ ...u, ...updated }));
      toast.success('تم تحديث بياناتك بنجاح');
      setEditOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function savePassword(ev) {
    ev.preventDefault();
    setPwError('');
    if (pwForm.newPassword.length < 6) return setPwError('كلمة المرور الجديدة قصيرة جدًا');
    if (pwForm.newPassword !== pwForm.confirm) return setPwError('كلمتا المرور غير متطابقتين');
    setSaving(true);
    try {
      await api.changePassword(pwForm.oldPassword, pwForm.newPassword);
      toast.success('تم تغيير كلمة المرور بنجاح');
      setPwOpen(false);
      setPwForm({ oldPassword: '', newPassword: '', confirm: '' });
    } catch (err) {
      setPwError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="page-head">
        <div><h1>الملف الشخصي</h1><p>بياناتك الأساسية وإعدادات الحساب</p></div>
      </div>

      <div className="card card-pad" style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        <div className="avatar avatar-lg">{initials}</div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>{user.name}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13.5 }}>عضو منذ {formatDate(user.joinDate)}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary" onClick={() => setEditOpen(true)}><Pencil size={15} /> تعديل الملف</button>
          <button className="btn btn-secondary" onClick={() => setPwOpen(true)}><KeyRound size={15} /> تغيير كلمة المرور</button>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><h3>معلومات الاتصال</h3></div>
        <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <InfoRow icon={Mail} label="البريد الإلكتروني" value={user.email} />
          <InfoRow icon={Phone} label="رقم الهاتف" value={user.phone} />
          <InfoRow icon={MapPin} label="الدولة" value={user.country} />
          <InfoRow icon={CalendarDays} label="تاريخ الانضمام" value={formatDate(user.joinDate)} />
        </div>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="تعديل الملف الشخصي">
        <form onSubmit={saveProfile} noValidate>
          <div className="field"><label>الاسم الكامل</label>
            <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="field"><label>رقم الهاتف</label>
            <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="field"><label>الدولة</label>
            <input className="input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
          </div>
          <button className="btn btn-primary btn-block" disabled={saving}>{saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</button>
        </form>
      </Modal>

      <Modal open={pwOpen} onClose={() => setPwOpen(false)} title="تغيير كلمة المرور">
        <form onSubmit={savePassword} noValidate>
          {pwError && <div className="auth-alert">{pwError}</div>}
          <div className="field"><label>كلمة المرور الحالية</label>
            <input className="input" type="password" value={pwForm.oldPassword} onChange={(e) => setPwForm({ ...pwForm, oldPassword: e.target.value })} />
          </div>
          <div className="field"><label>كلمة المرور الجديدة</label>
            <input className="input" type="password" value={pwForm.newPassword} onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })} />
          </div>
          <div className="field"><label>تأكيد كلمة المرور الجديدة</label>
            <input className="input" type="password" value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} />
          </div>
          <button className="btn btn-primary btn-block" disabled={saving}>{saving ? 'جاري الحفظ...' : 'تحديث كلمة المرور'}</button>
        </form>
      </Modal>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div className="stat-icon" style={{ background: 'var(--bg-sunken)', color: 'var(--text-muted)' }}><Icon size={17} /></div>
      <div>
        <div style={{ fontSize: 12, color: 'var(--text-faint)' }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 700 }}>{value}</div>
      </div>
    </div>
  );
}
