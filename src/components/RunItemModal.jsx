import { useState } from 'react';
import { Gem, PartyPopper } from 'lucide-react';
import Modal from './Modal';
import { ProgressBar } from './Feedback';

const MOCK_QUESTIONS = [
  { q: 'كم مرة تستخدم هذا النوع من الخدمات أسبوعيًا؟', options: ['نادرًا', '1-2 مرة', '3-5 مرات', 'يوميًا'] },
  { q: 'ما مدى رضاك عن التجربة الحالية؟', options: ['غير راضٍ', 'محايد', 'راضٍ', 'راضٍ جدًا'] },
  { q: 'هل توصي بها لصديق؟', options: ['بالتأكيد لا', 'ربما', 'نعم غالبًا', 'بكل تأكيد'] },
];

export default function RunItemModal({ open, item, onClose, onComplete }) {
  const [step, setStep] = useState(0); // 0..N-1 questions, N = done
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!item) return null;

  const total = MOCK_QUESTIONS.length;
  const isLast = step === total - 1;

  function reset() {
    setStep(0);
    setSelected(null);
    setFinished(false);
    setSubmitting(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleNext() {
    if (selected === null) return;
    if (!isLast) {
      setStep((s) => s + 1);
      setSelected(null);
      return;
    }
    setSubmitting(true);
    await onComplete(item);
    setSubmitting(false);
    setFinished(true);
  }

  return (
    <Modal open={open} onClose={handleClose} title={finished ? 'تهانينا' : item.title} width={480}>
      {!finished ? (
        <div>
          <div className="quiz-progress-label">
            <span>سؤال {step + 1} من {total}</span>
            <span>{Math.round(((step) / total) * 100)}%</span>
          </div>
          <ProgressBar value={(step / total) * 100} />
          <div style={{ marginTop: 20, marginBottom: 6, fontWeight: 700, fontSize: 15 }}>
            {MOCK_QUESTIONS[step].q}
          </div>
          <div style={{ marginTop: 14 }}>
            {MOCK_QUESTIONS[step].options.map((opt) => (
              <div
                key={opt}
                className={`quiz-option ${selected === opt ? 'selected' : ''}`}
                onClick={() => setSelected(opt)}
              >
                <span
                  style={{
                    width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--border)',
                    background: selected === opt ? 'var(--color-primary)' : 'transparent',
                    borderColor: selected === opt ? 'var(--color-primary)' : 'var(--border)',
                    flexShrink: 0,
                  }}
                />
                {opt}
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-block" disabled={selected === null || submitting} onClick={handleNext} style={{ marginTop: 16 }}>
            {submitting ? <span className="spinner" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,.4)' }} /> : isLast ? 'إنهاء وإرسال' : 'التالي'}
          </button>
        </div>
      ) : (
        <div className="success-box">
          <div className="check-wrap"><PartyPopper size={30} /></div>
          <h3>أحسنت! تم بنجاح</h3>
          <p>شكرًا لمشاركتك، تمت إضافة مكافأتك إلى رصيدك مباشرة</p>
          <div className="success-reward"><Gem size={16} /> +{item.reward} نقطة</div>
          <button className="btn btn-primary btn-block" onClick={handleClose}>تم</button>
        </div>
      )}
    </Modal>
  );
}
