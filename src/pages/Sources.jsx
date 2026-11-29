import { REFERENCES } from '../references.js';
import ReferenceLink from '../components/ReferenceLink.jsx';

/* What kind of source each one is, shown as a small label above the title. */
const KINDS = {
  'almeida-2023': 'Journal article',
  'atlassian-burndown': 'Product guide',
  'deterding-2011': 'Conference paper',
  'grenning-2002': 'White paper',
  'hamari-2014': 'Conference paper',
  'hanus-fox-2015': 'Journal article',
  'hohmann-speed-boat': 'Web article',
  'hohmann-2006': 'Book',
  'schwaber-2004': 'Book',
  'scrum-guide-2020': 'Official guide',
  'strathern-1997': 'Journal article',
};

const domain = (url) => new URL(url).hostname.replace(/^www\./, '');
const withPeriod = (text) => /[.!?]$/.test(text) ? text : text + '.';

export default function Sources() {
  const research = REFERENCES.filter((reference) => ['Journal article', 'Conference paper', 'White paper'].includes(KINDS[reference.id])).length;
  const books = REFERENCES.filter((reference) => KINDS[reference.id] === 'Book').length;
  return (
    <section id="sources" className="page active sources-page" aria-labelledby="sources-title">
      <header className="sources-head">
        <div>
          <span className="eyebrow">research & reading</span>
          <h1 id="sources-title" className="page-title lesson-title">Sources & references</h1>
          <p className="sub">The research and guides behind the lessons, missions and quiz. Each title opens the original in a new tab.</p>
        </div>
        <dl className="sources-count">
          <div><dt>Sources</dt><dd>{REFERENCES.length}</dd></div>
          <div><dt>Research papers</dt><dd>{research}</dd></div>
          <div><dt>Books</dt><dd>{books}</dd></div>
        </dl>
      </header>

      <ol className="references-list" aria-label="References">
        {REFERENCES.map((reference) => (
          <li key={reference.id} id={'reference-' + reference.id}>
            <span className="reference-kind">{KINDS[reference.id]}</span>
            <ReferenceLink reference={reference}>
              <cite>{withPeriod(reference.title)}</cite><span className="reference-arrow" aria-hidden="true">↗</span>
            </ReferenceLink>
            <p className="reference-meta">
              {reference.authors} ({reference.year}).{reference.publication && ' ' + withPeriod(reference.publication)}
              <span className="reference-domain">{domain(reference.url)}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
