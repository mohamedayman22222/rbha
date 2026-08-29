import { Clock, Gem, CircleCheck } from 'lucide-react';
import { ProgressBar } from './Feedback';

const difficultyClass = { 'سهل': 'tag-easy', 'متوسط': 'tag-mid', 'صعب': 'tag-hard' };

export function SurveyCard({ survey, onStart }) {
  const isCompleted = survey.status === 'completed';
  const isInProgress = survey.status === 'in_progress';
  return (
    <div className="card item-card fade-up">
      <div className="item-top">
        <div>
          <h4>{survey.title}</h4>
          <p className="desc">{survey.description}</p>
        </div>
        {isCompleted && <span className="badge badge-gold"><CircleCheck size={13} /> مكتمل</span>}
      </div>
      <div className="item-meta">
        <span><Clock size={13} /> {survey.time} دقائق</span>
        <span className={difficultyClass[survey.difficulty]}>{survey.difficulty}</span>
        <span>{survey.questionsCount} سؤال</span>
      </div>
      {isInProgress && <ProgressBar value={survey.progress} />}
      <div className="item-foot">
        <span className="item-reward"><Gem size={15} style={{ verticalAlign: '-2px' }} /> {survey.reward} نقطة</span>
        <button
          className={`btn btn-sm ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
          disabled={isCompleted}
          onClick={() => onStart(survey)}
        >
          {isCompleted ? 'تم الإكمال' : isInProgress ? 'متابعة الاستبيان' : 'ابدأ الاستبيان'}
        </button>
      </div>
    </div>
  );
}

export function TaskCard({ task, onStart }) {
  const isCompleted = task.status === 'completed';
  const isInProgress = task.status === 'in_progress';
  return (
    <div className="card item-card fade-up">
      <div className="item-top">
        <div>
          <span className="badge badge-neutral" style={{ marginBottom: 8 }}>{task.type}</span>
          <h4>{task.title}</h4>
          <p className="desc">{task.description}</p>
        </div>
      </div>
      <div className="item-meta">
        <span><Clock size={13} /> {task.time} دقائق</span>
        <span>الشروط: {task.requirements}</span>
      </div>
      <div className="item-foot">
        <span className="item-reward"><Gem size={15} style={{ verticalAlign: '-2px' }} /> {task.reward} نقطة</span>
        <button
          className={`btn btn-sm ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
          disabled={isCompleted}
          onClick={() => onStart(task)}
        >
          {isCompleted ? 'تم الإكمال' : isInProgress ? 'متابعة المهمة' : 'ابدأ المهمة'}
        </button>
      </div>
    </div>
  );
}
