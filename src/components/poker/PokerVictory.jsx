import { useEffect, useRef } from 'react';
import { POKER_SCENARIOS } from '../../poker.js';
import Icon from '../Icon.jsx';

export default function PokerVictory({ exercise, onRestart, onReview }) {
  const heading = useRef(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  return (
    <section className="poker-victory poker-summary" aria-labelledby="poker-victory-title">
      <div className="poker-confetti" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <i key={index} style={{ '--particle-x': `${5 + index * 37 % 90}%`,
          '--particle-delay': `${index % 6 * .1}s`, '--particle-turn': `${index % 2 ? 260 : -220}deg` }} />)}
      </div>
      <span className="eyebrow">All three stories explored</span>
      <h2 id="poker-victory-title" ref={heading} tabIndex={-1}>Your cards next to the guide</h2>
      <p className="poker-victory-intro">Where your card differs from the guide, that's the conversation to have with your team.</p>
      <div className="poker-pro-achievement">
        <Icon name="medal" />
        <div><small>In-game achievement</small><strong>Poker Pro</strong><span>You estimated and reviewed every story.</span></div>
        <span className="poker-pro-stamp" aria-hidden="true">Done</span>
      </div>
      <div className="poker-summary-scroll">
        <table>
          <caption>Your estimates</caption>
          <thead><tr><th scope="col">User story</th><th scope="col">Your card</th><th scope="col">Discussion guide</th></tr></thead>
          <tbody>{POKER_SCENARIOS.map((story, index) => <tr key={story.id}>
            <th scope="row"><span>{index + 1}</span>{story.title}</th>
            <td>{exercise.estimates[story.id] === '?' ? 'Not sure (?)' : `${exercise.estimates[story.id]} points`}</td>
            <td>{story.suggestedEstimate} points</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="poker-victory-note">Story points are relative, so there is no correct hand. The stars count stories you explored, whatever card you played.</p>
      <div className="poker-victory-actions">
        <button type="button" className="poker-button is-gold poker-restart" onClick={onRestart}>Play again <span aria-hidden="true">↻</span></button>
        <button type="button" className="poker-button is-outline poker-review" onClick={onReview}>Review the stories <span aria-hidden="true">→</span></button>
      </div>
    </section>
  );
}
