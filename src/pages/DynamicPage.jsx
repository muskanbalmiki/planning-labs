import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { API_BASE } from '../admin/adminUpload';


/* Shared drawing code for admin-made sections. Used by About, DynamicPage and any other page. */

/* ---------- small helpers ---------- */
const lines = (s = '') => s.split('\n').map((x) => x.trim()).filter(Boolean);
const paras = (s = '') => s.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
const parts = (s = '') => lines(s).map((l) => l.split('|').map((x) => x.trim()));
const num = (i) => String(i + 1).padStart(2, '0');

const withIds = (list) => list.map((s, i) => ({ id: `seed-${i}`, hidden: false, ...s }));

function ButtonArrow() {
  return <span className="pab-btn-icon" aria-hidden="true">↗</span>;
}

function Go({ to, className, children, arrow }) {
  if (!to || !children) return null;
  const inner = <>{children}{arrow && <span aria-hidden="true">{arrow}</span>}</>;
  if (/^(https?:|#|mailto:)/.test(to)) return <a href={to} className={className}>{inner}</a>;
  return <Link to={to} className={className}>{inner}</Link>;
}

const Heading = ({ d, id, as: H = 'h2', className = 'pab-h2' }) => (
  <H id={id} className={className}>
    {d.heading}
    {d.accent && (<><br /><span>{d.accent}</span></>)}
  </H>
);

const Paras = ({ text }) => paras(text).map((p, i) => <p className="pab-copy" key={i}>{p}</p>);

const Tags = ({ text, label }) => (
  <ul className="pab-tags" aria-label={label}>
    {lines(text).map((t) => <li key={t}>{t}</li>)}
  </ul>
);

function Media({ src, ...props }) {
  if (!src) return null;
  const yt = src.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
  const vm = src.match(/vimeo\.com\/(\d+)/);
  const embed = yt ? `https://www.youtube.com/embed/${yt[1]}` : vm ? `https://player.vimeo.com/video/${vm[1]}` : null;
  if (embed) {
    return (
      <div style={{ aspectRatio: '16/9' }}>
        <iframe src={embed} title="Video" allowFullScreen style={{ width: '100%', height: '100%', border: 0, borderRadius: 12 }} />
      </div>
    );
  }
  return <video src={src} preload="metadata" playsInline style={{ maxWidth: '100%', borderRadius: 12 }} {...props} />;
}

const Img = ({ src, alt }) =>
  src ? <img src={src} alt={alt || ''} loading="lazy" style={{ maxWidth: '100%', borderRadius: 12 }} /> : null;

/* ---------- one renderer per section type ---------- */
const RENDER = {
  hero: (d) => (
    <header className="pab-hero">
      <span className="pab-glow pab-glow-gold" aria-hidden="true" />
      <span className="pab-glow pab-glow-purple" aria-hidden="true" />
      <div className="container-pl pab-container">
        {d.eyebrow && <span className="pab-pill">{d.eyebrow}</span>}
        <Heading d={d} as="h1" className="pab-title" />
        <p className="pab-lead">{d.text}</p>
        <div className="pab-actions">
          {d.btn1Label && (
            <Go to={d.btn1Link} className="pab-btn"><ButtonArrow />{d.btn1Label}</Go>
          )}
          <Go to={d.btn2Link} className="pab-text-link" arrow="↓">{d.btn2Label}</Go>
        </div>
      </div>
    </header>
  ),

  intro: (d, k) => (
    <section className="pab-section" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-intro-grid">
          <div>
            <span className="pab-kicker">{d.eyebrow}</span>
            <Heading d={d} id={`t-${k}`} />
            <Paras text={d.text} />
          </div>
          <dl className="pab-stats">
            {parts(d.stats).map(([value, label]) => (
              <div className="pab-stat-card" key={label}>
                <dt className="pab-stat-label">{label}</dt>
                <dd className="pab-stat-value">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  ),

  twoCards: (d, k) => (
    <section className="pab-section pab-section-alt" id="pab-vision" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-section-head">
          <span className="pab-kicker">{d.eyebrow}</span>
          <Heading d={d} id={`t-${k}`} />
        </div>
        <div className="pab-purpose-grid">
          {[['1', 'pab-vision-card'], ['2', 'pab-mission-card']].map(([n, cls]) => (
            <article className={`pab-purpose-card ${cls}`} key={n}>
              <span className="pab-card-label">{d[`c${n}Label`]}</span>
              <h3>{d[`c${n}Title`]}</h3>
              <Paras text={d[`c${n}Text`]} />
              <Tags text={d[`c${n}Tags`]} label={d[`c${n}Label`]} />
            </article>
          ))}
        </div>
      </div>
    </section>
  ),

  steps: (d, k) => (
    <section className="pab-section" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-section-head">
          <span className="pab-kicker">{d.eyebrow}</span>
          <Heading d={d} id={`t-${k}`} />
          <p className="pab-copy">{d.text}</p>
        </div>
        <div className="pab-pillars">
          {parts(d.items).map(([title, text], i) => (
            <article className="pab-pillar-card" key={title}>
              <span className="pab-number" aria-hidden="true">{num(i)}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  ),

  columns: (d, k) => (
    <section className="pab-section pab-section-alt" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-section-head">
          <span className="pab-kicker">{d.eyebrow}</span>
          <Heading d={d} id={`t-${k}`} />
        </div>
        <div className="pab-expertise-grid">
          {['1', '2'].map((n, i) => (
            <article className="pab-expertise-card" key={n}>
              <span className="pab-number" aria-hidden="true">{num(i)}</span>
              <h3>{d[`c${n}Title`]}</h3>
              <p className="pab-copy">{d[`c${n}Text`]}</p>
              <ul className="pab-service-list">
                {lines(d[`c${n}List`]).map((li) => <li key={li}>{li}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  ),

  timeline: (d, k) => (
    <section className="pab-section" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-timeline-grid">
          <div>
            <span className="pab-kicker">{d.eyebrow}</span>
            <Heading d={d} id={`t-${k}`} />
            <p className="pab-copy">{d.text}</p>
          </div>
          <ol className="pab-timeline">
            {parts(d.items).map(([year, title, text]) => (
              <li className="pab-timeline-item" key={year}>
                <span className="pab-timeline-dot" aria-hidden="true" />
                <span className="pab-timeline-year">{year}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  ),

  profile: (d, k) => (
    <section className="pab-section pab-section-alt" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-founder-card">
          <div className="pab-founder-info">
            <span className="pab-kicker">{d.eyebrow}</span>
            <Img src={d.photo} alt={d.name} />
            <h2 id={`t-${k}`} className="pab-h2">{d.name}</h2>
            <span className="pab-founder-role">{d.role}</span>
            <p className="pab-copy">{d.bio}</p>
          </div>
          <div className="pab-founder-message">
            <span className="pab-card-label">{d.sideLabel}</span>
            <h3>{d.sideHeading}</h3>
            <Paras text={d.sideText} />
          </div>
        </div>
      </div>
    </section>
  ),

  team: (d, k) => (
    <section className="pab-section" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-team-grid">
          <div>
            <span className="pab-kicker">{d.eyebrow}</span>
            <Heading d={d} id={`t-${k}`} />
            <p className="pab-copy">{d.text}</p>
            <Tags text={d.teamTags} label="Team disciplines" />
            <Img src={d.image} alt="" />
            <Media src={d.video} controls />
          </div>
          <div className="pab-presence-card">
            <span className="pab-card-label">{d.presenceLabel}</span>
            <h3>{d.presenceHeading}</h3>
            <Tags text={d.locations} label="Markets and regions" />
            <div className="pab-production">
              <h4>{d.noteTitle}</h4>
              <p className="pab-copy">{d.noteText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  ),

  ctaBanner: (d, k) => (
    <section className="pab-section pab-last" aria-labelledby={`t-${k}`}>
      <div className="container-pl pab-container">
        <div className="pab-cta">
          <span className="pab-pill">{d.eyebrow}</span>
          <Heading d={d} id={`t-${k}`} />
          <p className="pab-copy">{d.text}</p>
          <div className="pab-actions">
            {d.btn1Label && (
              <Go to={d.btn1Link} className="pab-btn"><ButtonArrow />{d.btn1Label}</Go>
            )}
            <Go to={d.btn2Link} className="pab-text-link" arrow="→">{d.btn2Label}</Go>
          </div>
        </div>
      </div>
    </section>
  ),

  /* ---- sections you may add later from the admin ---- */
  banner: (d) => (
    <header className="pab-hero" style={d.image ? { backgroundImage: `url(${d.image})`, backgroundSize: 'cover' } : undefined}>
      <div className="container-pl pab-container">
        <h1 className="pab-title">{d.heading}</h1>
        <p className="pab-lead">{d.subheading}</p>
        {d.buttonText && <Go to={d.buttonLink} className="pab-btn"><ButtonArrow />{d.buttonText}</Go>}
      </div>
    </header>
  ),

  text: (d) => (
    <section className="pab-section">
      <div className="container-pl pab-container">
        {d.heading && <h2 className="pab-h2">{d.heading}</h2>}
        <Paras text={d.body} />
      </div>
    </section>
  ),

  textImage: (d) => (
    <section className="pab-section">
      <div className="container-pl pab-container pab-intro-grid" style={d.imageSide === 'left' ? { direction: 'rtl' } : undefined}>
        <div style={{ direction: 'ltr' }}>
          {d.heading && <h2 className="pab-h2">{d.heading}</h2>}
          <Paras text={d.body} />
          {d.buttonText && <Go to={d.buttonLink} className="pab-btn"><ButtonArrow />{d.buttonText}</Go>}
        </div>
        <div style={{ direction: 'ltr' }}><Img src={d.image} alt={d.imageAlt} /></div>
      </div>
    </section>
  ),

  video: (d) => (
    <section className="pab-section">
      <div className="container-pl pab-container">
        {d.heading && <h2 className="pab-h2">{d.heading}</h2>}
        <Media src={d.videoUrl} controls />
        {d.caption && <p className="pab-copy">{d.caption}</p>}
      </div>
    </section>
  ),

  cta: (d) => (
    <section className="pab-section">
      <div className="container-pl pab-container">
        <div className="pab-cta">
          {d.heading && <h2 className="pab-h2">{d.heading}</h2>}
          <p className="pab-copy">{d.body}</p>
          {d.buttonText && <Go to={d.buttonLink} className="pab-btn"><ButtonArrow />{d.buttonText}</Go>}
        </div>
      </div>
    </section>
  ),
};


/* ---- generic "Images & video" section (usable on any page) ---- */
RENDER.serviceMedia = (d) => (
  <section className="pab-section">
    <div className="container-pl pab-container">
      {d.heading && <h2 className="pab-h2">{d.heading}</h2>}
      <Paras text={d.text} />
      <Img src={d.image} alt={d.imageAlt} />
      <Media src={d.video} controls />
    </div>
  </section>
);

export { RENDER, withIds };

// draws a list of saved sections (hidden ones are skipped)
export function Sections({ sections = [] }) {
  return (
    <>
      {sections
        .filter((s) => !s.hidden && RENDER[s.type])
        .map((s, i) => (
          <div key={s.id || i} style={{ display: 'contents' }}>
            {RENDER[s.type](s.data || {}, s.id || i)}
          </div>
        ))}
    </>
  );
}

/*
  Shows ANY page created in the admin, with no code change.
  The address in the browser (for example /services/drone-shows or /landing/diwali)
  is matched with the page that has the same slug in the admin.

  Used two ways:
    1. As the last route in your router:   <Route path="*" element={<DynamicPage />} />
    2. Inside ServiceDetail, for services that are not in data/services.js:  <DynamicPage slug="/services/xyz" />
*/
export default function DynamicPage({ slug }) {
  const { pathname } = useLocation();
  const path = (slug || pathname).replace(/\/+$/, '') || '/';
  const [state, setState] = useState({ loading: true, sections: [] });

  useEffect(() => {
    let live = true;
    setState({ loading: true, sections: [] });
    fetch(`${API_BASE}/api/pages/content?slug=${encodeURIComponent(path)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((p) => live && setState({ loading: false, sections: p.sections || [] }))
      .catch(() => live && setState({ loading: false, sections: [] }));
    return () => { live = false; };
  }, [path]);

  if (state.loading) return <div className="pab-page" style={{ minHeight: '60vh' }} />;

  if (!state.sections.length) {
    return (
      <div className="pab-page">
        <section className="pab-section">
          <div className="container-pl pab-container">
            <h1 className="pab-h2">Page not found</h1>
            <p className="pab-copy">We could not find this page.</p>
            <Link to="/" className="pab-btn">Back to home</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pab-page">
      <Sections sections={state.sections} />
    </div>
  );
}