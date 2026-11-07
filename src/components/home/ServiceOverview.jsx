import { Link } from 'react-router-dom';
import { verticals } from '../../data/services';

// same palette as the hero; each card gets a photo with a colour tint on top
const themes = [
  {
    accent: '#ffc756',
    on: '#2a1a05',
    icon: 'bi-megaphone-fill',
    photo: '/images/services/experiential.jpg',
    tint: 'rgba(255, 155, 23, 0.55)',
    blurb:
      'Creating meaningful brand experiences through events, activations, exhibitions and immersive experiences.',
  },
  {
    accent: '#b89bdd',
    on: '#1a1024',
    icon: 'bi-graph-up-arrow',
    photo: '/images/services/digital.jpg',
    tint: 'rgba(122, 84, 167, 0.65)',
    blurb:
      'Building digital experiences and campaigns that connect brands with the audiences that matter.',
  },
];

const lines = (s = '') => String(s).split('\n').map((x) => x.trim()).filter(Boolean);

// "Service name | /services/slug"  (a bare slug also works)
const parseService = (line) => {
  const [name, ...rest] = line.split('|');
  return { name: name.trim(), to: rest.join('|').trim() };
};
const hrefOf = (to) => {
  if (!to) return '/services';
  if (/^(\/|https?:)/.test(to)) return to;
  return `/services/${to}`;
};

function Go({ to, children, ...rest }) {
  return /^https?:/.test(to) ? (
    <a href={to} target="_blank" rel="noreferrer" {...rest}>{children}</a>
  ) : (
    <Link to={to} {...rest}>{children}</Link>
  );
}

// `data` comes from the admin (Home page, "What we do" section). Empty = the original content.
export default function ServiceOverview({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'What we do';
  const heading = d.heading || 'Two Disciplines.';
  const accent = d.accent || 'One Team. Complete Brand Solutions.';

  const vs = Object.values(verticals);
  const cards = themes.map((t, i) => {
    const v = vs[i] || {};
    const k = `c${i + 1}`;
    const typed = lines(d[`${k}Services`]).map(parseService);
    const services = typed.length
      ? typed
      : (v.services || []).slice(0, 4).map((s) => ({ name: s.name, to: `/services/${s.slug}` }));
    const name = d[`${k}Name`] || v.name || '';
    return {
      key: v.slug || k,
      t,
      name,
      text: d[`${k}Text`] || v.description || t.blurb,
      photo: d[`${k}Photo`] || t.photo,
      services,
      cta: d[`${k}Button`] || `Explore ${name}`,
      to: d[`${k}Link`] || `/${v.slug || ''}`,
    };
  });

  return (
    <section className="section services-section">
      <div className="container-pl">
        {/* header */}
        <div className="sv-intro">
          <div>
            <span className="sv-pill">{eyebrow}</span>
            <h2 className="sv-heading">
              {heading} <span className="sv-grad">{accent}</span>
            </h2>
          </div>
        </div>

        {/* cards */}
        <div className="sv-wrap">
          {cards.map((c) => (
            <article
              key={c.key}
              className="sv-pane"
              style={{
                '--accent': c.t.accent,
                '--on': c.t.on,
                '--bg': `linear-gradient(160deg, ${c.t.tint} 0%, rgba(8,6,15,0.88) 78%), url('${c.photo}') center / cover no-repeat, #08060f`,
              }}
            >
              <div className="sv-body">
                <div className="sv-head">
                  <span className="sv-icon">
                    <i className={`bi ${c.t.icon}`}></i>
                  </span>
                </div>

                <h3 className="sv-title">{c.name}</h3>
                <p className="sv-blurb">{c.text}</p>

                <ul className="sv-list">
                  {c.services.map((s, n) => (
                    <li key={s.name + n}>
                      <Go to={hrefOf(s.to)}>
                        <em>{String(n + 1).padStart(2, '0')}</em>
                        <span>{s.name}</span>
                        <b><i className="bi bi-send"></i></b>
                      </Go>
                    </li>
                  ))}
                </ul>

                <Go to={c.to} className="sv-cta">
                  {c.cta} <i className="bi bi-arrow-right"></i>
                </Go>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}