import { NAV, MISSION_PAGES } from '../data.js';
import { useApp } from '../App.jsx';
import Icon from './Icon.jsx';

export default function Nav() {
  const { page, go, d } = useApp();
  const current = MISSION_PAGES.includes(page) ? 'missions' : page;

  return (
    <nav aria-label="Main">
      <div className="navinner">
        <a className="brand" href="#home" aria-label="Sprint Quest, go to Home"
          onClick={(event) => { event.preventDefault(); go('home'); }}>
          <span className="logo" aria-hidden="true"><Icon name="check" /></span> Sprint Quest
        </a>
        <div className="links">
          {Object.entries(NAV).map(([key, label]) => (
            <button key={key} onClick={() => go(key)} aria-current={key === current ? 'page' : undefined}>
              {label}
            </button>
          ))}
        </div>
        <span className="xp-pill"><Icon name="star" /> {d.xp} XP</span>
        <span className="level-pill" role="group" aria-label={`Level ${d.level} · ${d.levelTitle}`} title={d.levelTitle}>
          <span>Level {d.level}</span><span className="level-title">{d.levelTitle}</span>
        </span>
      </div>
    </nav>
  );
}
