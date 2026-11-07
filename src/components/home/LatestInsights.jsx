import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';

// reads whichever field name your data uses
const coverOf = (b) => b.image || b.img || b.thumbnail || b.cover || '';
// gradients go straight into `background`, real image paths go into url(...)
const bgOf = (b) => {
  const c = coverOf(b);
  if (!c) return undefined;
  return c.startsWith('linear-gradient') || c.startsWith('radial-gradient')
    ? { backgroundImage: c }
    : { backgroundImage: `url(${c})` };
};
const titleOf = (b) => b.title || b.name || 'Untitled';
const textOf = (b) => b.excerpt || b.summary || b.description || '';
const catOf = (b) => b.category || b.tag || '';
const linkOf = (b) => b.link || `/insights/${b.slug || b.id}`;
const metaOf = (b) => [b.date, b.readTime || b.read_time].filter(Boolean).join('  ·  ');

const lines = (s = '') => String(s).split('\n').map((x) => x.trim()).filter(Boolean);

// "Title | Category | Date | Read time | Image | Link | Short text"
const parse = (line, i) => {
  const [title = '', category = '', date = '', readTime = '', image = '', link = '', ...text] = line.split('|');
  return {
    id: `li-${i}`,
    title: title.trim(),
    category: category.trim(),
    date: date.trim(),
    readTime: readTime.trim(),
    image: image.trim(),
    link: link.trim() || '/insights',
    excerpt: text.join('|').trim(),
  };
};

function Go({ to, children, ...rest }) {
  return /^https?:/.test(to) ? (
    <a href={to} target="_blank" rel="noreferrer" {...rest}>{children}</a>
  ) : (
    <Link to={to} {...rest}>{children}</Link>
  );
}

// `data` comes from the admin (Home page, "Insights" section).
// Cards empty = your 3 newest blog articles, automatically.
export default function LatestInsights({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'Latest insights';
  const heading = d.heading || 'Latest from Planning Labs';
  const buttonLabel = d.buttonLabel || 'View all insights';
  const buttonLink = d.buttonLink || '/insights';

  const typed = lines(d.items).map(parse).filter((b) => b.title);
  const list = (typed.length ? typed : blogs).slice(0, 3);
  const [main, ...rest] = list;
  if (!main) return null;

  return (
    <section className="section insights-section">
      <div className="container-pl">
        {/* header */}
        <div className="in-head">
          <div>
            <span className="in-pill">{eyebrow}</span>
            <h2 className="in-title">{heading}</h2>
          </div>
          <Go to={buttonLink} className="in-btn">
            {buttonLabel}
            <span className="in-btn-icon"><i className="bi bi-arrow-right"></i></span>
          </Go>
        </div>

        <div className="in-grid">
          {/* big featured post */}
          <Go to={linkOf(main)} className="in-main">
            <span className="in-photo" style={bgOf(main)} />
            <span className="in-main-top">
              {catOf(main) && <span className="in-tag">{catOf(main)}</span>}
            </span>
            <span className="in-main-body">
              <span className="in-meta">{metaOf(main)}</span>
              <span className="in-main-title">{titleOf(main)}</span>
              {textOf(main) && <span className="in-main-text">{textOf(main)}</span>}
              <span className="in-read">
                Read article <i className="bi bi-arrow-up-right"></i>
              </span>
            </span>
          </Go>

          {/* two slim posts */}
          <div className="in-side">
            {rest.map((b, i) => (
              <Go
                key={b.id ?? i}
                to={linkOf(b)}
                className="in-small"
                style={{ '--accent': i % 2 ? '#ffc756' : '#b89bdd' }}
              >
                <span className="in-thumb" style={bgOf(b)} />
                <span className="in-small-body">
                  {catOf(b) && <span className="in-small-tag">{catOf(b)}</span>}
                  <span className="in-small-title">{titleOf(b)}</span>
                  <span className="in-meta">{metaOf(b)}</span>
                </span>
                <span className="in-go"><i className="bi bi-arrow-up-right"></i></span>
              </Go>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}