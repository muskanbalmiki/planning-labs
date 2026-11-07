import { Link } from 'react-router-dom';
import { milestones as defaults, leadership } from '../../data/milestones';

const DEFAULT_NOTE =
  '{name}, has been conferred an Honorary Doctorate in recognition of his entrepreneurial contributions to marketing and leadership.';

const lines = (s = '') => String(s).split('\n').map((x) => x.trim()).filter(Boolean);

// "icon | Type | Title | Venue"
const parse = (line, i) => {
  const [icon = '', type = '', title = '', ...venue] = line.split('|');
  return {
    id: `m-${i}`,
    icon: icon.trim() || 'bi-stars',
    type: type.trim(),
    title: title.trim(),
    venue: venue.join('|').trim(),
  };
};

// `data` comes from the admin (Home page, "Milestones" section). Empty = the original content.
export default function MilestonesPreview({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'Milestones';
  const heading = d.heading || "Moments we've brought to life";
  const linkLabel = d.linkLabel || 'Explore Our Milestones';
  const linkUrl = d.linkUrl || '/milestones';
  const leaderName = d.leaderName || leadership.name;

  const typed = lines(d.items).map(parse).filter((m) => m.title);
  const list = typed.length ? typed : defaults;

  // {name} in the sentence is replaced by the leader's name, shown in bold
  const note = d.note || DEFAULT_NOTE;
  const [before, ...after] = note.split('{name}');

  return (
    <section className="ms-section ms-home">
      <div className="container-pl">
        <span className="cp-pill">{eyebrow}</span>
        <h2 className="ms-h2">{heading}</h2>

        <div className="row g-4 mt-1">
          {list.map((m, i) => (
            <div key={m.id ?? i} className="col-md-6 col-lg-3">
              <article className="ms-card">
                <span className="ms-icon"><i className={`bi ${m.icon}`}></i></span>
                <span className="ms-type">{m.type}</span>
                <h3>{m.title}</h3>
                <div className="ms-meta">
                  <span><i className="bi bi-geo-alt"></i> {m.venue}</span>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="ms-strip">
          <p>
            {after.length ? (
              <>
                {before}
                <strong>{leaderName}</strong>
                {after.join('{name}')}
              </>
            ) : (
              note
            )}
          </p>
          <Link to={linkUrl} className="ms-link">
            {linkLabel} <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}