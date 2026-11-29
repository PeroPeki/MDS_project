import Icon from '../Icon.jsx';

export default function QuizProgress({ completed, total, xp, maxXp, totalXp }) {
  const percent = Math.round((completed / total) * 100);
  return (
    <div className="quiz-progress-panel">
      <div className="quiz-progress-copy">
        <strong>{completed}<span> of {total} answered</span></strong>
        <div className="quiz-progress-track bar" role="progressbar" aria-label="Questions completed"
          aria-valuenow={completed} aria-valuemin={0} aria-valuemax={total} aria-valuetext={`${completed} of ${total} questions completed`}>
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>
      <div className="quiz-xp-counter">
        <span className="quiz-xp-symbol"><Icon name="star" /></span>
        <div><span className="quiz-label">Quiz XP</span><strong>{xp}<span> / {maxXp}</span></strong>
          <small>{totalXp} XP in total</small></div>
      </div>
    </div>
  );
}
