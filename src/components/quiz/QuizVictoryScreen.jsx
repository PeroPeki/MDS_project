import { useEffect, useRef } from 'react';
import { BADGES, QUESTIONS } from '../../data.js';
import Icon from '../Icon.jsx';

const MESSAGES = {
  3: ['Excellent result', 'Almost every answer was right on the first try.'],
  2: ['Good result', 'You got there, a few of them on a second or third try.'],
  1: ['All ten answered', 'Several took a few tries. Review them before the next mission.'],
};
const CONFETTI_COLORS = ['var(--note-yellow)', 'var(--note-pink)', 'var(--note-blue)', 'var(--note-green)'];

export default function QuizVictoryScreen({ results, go, onReview }) {
  const titleRef = useRef(null);
  const [title, message] = MESSAGES[results.quizStars];
  const badge = BADGES[2];
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);

  return (
    <section className="quiz-victory" aria-labelledby="quiz-victory-title">
      <div className="quiz-confetti" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => <i key={i} style={{ '--x': `${5 + (i * 37) % 90}%`, '--delay': `${(i % 5) * 0.12}s`, '--turn': `${i % 2 ? 260 : -220}deg`, background: CONFETTI_COLORS[i % 4] }} />)}
      </div>
      <span className="eyebrow">Mission 3 complete</span>
      <h1 id="quiz-victory-title" ref={titleRef} tabIndex={-1}>Quiz complete</h1>
      <div className="quiz-stars" role="img" aria-label={`${results.quizStars} out of 3 stars`}>
        {[1, 2, 3].map((star) => <span key={star} className={star <= results.quizStars ? 'is-earned' : ''} style={{ '--star-delay': `${star * 110}ms` }}><Icon name="star" /></span>)}
      </div>
      <h2>{title}</h2><p className="quiz-victory-message">{message}</p>
      <dl className="quiz-victory-stats">
        <div><dt>Quiz XP earned</dt><dd>{results.quizXp}<span> / {results.quizMaxXp} XP</span></dd></div>
        <div><dt>Questions completed</dt><dd>{results.quizCorrectCount}<span> / {QUESTIONS.length}</span></dd></div>
        <div><dt>Total attempts</dt><dd>{results.quizAttempts}</dd></div>
      </dl>
      {results.badges[2] && <div className="quiz-victory-badge"><span aria-hidden="true"><Icon name={badge.icon} /></span>
        <div><small>Badge earned</small><strong>{badge.name}</strong><p>{badge.text}</p></div><Icon name="check" /></div>}
      <p className="quiz-rating-note">Stars come from quiz XP: 90+ gives 3, 60–89 gives 2, below 60 gives 1. They add no extra XP.</p>
      <div className="quiz-victory-actions">
        <button type="button" className="quiz-button is-primary" onClick={() => go('dashboard')}>Go to Dashboard <span aria-hidden="true">→</span></button>
        <button type="button" className="quiz-button is-light" onClick={() => go('missions')}>Other missions</button>
      </div>
      <button type="button" className="quiz-text-button" onClick={onReview}>Review your answers</button>
    </section>
  );
}
