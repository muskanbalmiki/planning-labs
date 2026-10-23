import { useParams, Link, Navigate } from 'react-router-dom';
import { projects, getProjectById } from '../data/projects';

/* the address of your "Our Work" list page (the back link goes here) — change it if yours is different */
const WORK_LIST = '/our-work';

/* ---- same helpers as the Our Work page ---- */
const catOf = (p) => p.category || '';
const imgOf = (p) => p.image || p.img || p.thumbnail || p.cover || '';
const titleOf = (p) => p.title || p.name || '';
const linkOf = (p) => `/work/${p.slug || p.id}`;
const isDigital = (p) => String(catOf(p)).toLowerCase().includes('digital');
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');

// cover can be a CSS gradient (like in projects.js) or an image path
const bgOf = (p) => {
  const v = imgOf(p);
  if (!v) return undefined;
  return /gradient\(|^url\(/.test(v) ? v : `url(${v})`;
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = getProjectById(id);
  if (!project) return <Navigate to={WORK_LIST} replace />;

  const digital = isDigital(project);

  const facts = [
    { icon: 'bi-grid', label: 'Service', value: project.service },
    { icon: 'bi-building', label: 'Industry', value: project.industry },
    { icon: 'bi-calendar3', label: 'Year', value: project.year },
    { icon: 'bi-bullseye', label: 'Discipline', value: cap(project.category) },
  ].filter((f) => f.value);

  // previous / next project (wraps around)
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  // related: same service first, then same discipline
  const others = projects.filter((p) => p.id !== project.id);
  const sameService = others.filter((p) => p.service === project.service);
  const sameCat = others.filter((p) => p.category === project.category && !sameService.includes(p));
  const related = [...sameService, ...sameCat].slice(0, 3);

  // light follows the cursor on cards
  const spot = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className={`pd-page${digital ? ' is-digital' : ''}`}>
      {/* ================= hero on the project cover ================= */}
      <header className="pd-hero">
        <div
          className="pd-hero-bg"
          style={bgOf(project) ? { backgroundImage: bgOf(project) } : undefined}
          aria-hidden="true"
        />
        <div className="container-pl pd-hero-inner">
          {/* <Link to={WORK_LIST} className="pd-back">
            <i className="bi bi-arrow-left"></i> All work
          </Link> */}
          <span className="pd-tag">{cap(project.category)}</span>
          <h1 className="pd-title">{titleOf(project)}</h1>
          {project.summary && <p className="pd-lead">{project.summary}</p>}
        </div>
      </header>

      {/* ================= project facts ================= */}
      <section className="pd-section pd-first">
        <div className="container-pl">
          <div className="pd-facts">
            {facts.map((f) => (
              <div key={f.label} className="pd-fact" onMouseMove={spot}>
                <span className="pd-icon"><i className={`bi ${f.icon}`}></i></span>
                <span className="pd-fact-label">{f.label}</span>
                <b className="pd-fact-value">{f.value}</b>
              </div>
            ))}
          </div>

          {/* optional blocks: they appear only when the project has these fields */}
          {project.results && project.results.length > 0 && (
            <div className="pd-stats">
              {project.results.map((r, i) => (
                <div key={i} className="pd-stat" onMouseMove={spot}>
                  <b>{r.value}</b>
                  <span>{r.label}</span>
                </div>
              ))}
            </div>
          )}

          {(project.challenge || project.approach) && (
            <div className="row g-4">
              {project.challenge && (
                <div className="col-lg-6">
                  <div className="pd-story" onMouseMove={spot}>
                    <span className="pd-pill">The challenge</span>
                    <p>{project.challenge}</p>
                  </div>
                </div>
              )}
              {project.approach && (
                <div className="col-lg-6">
                  <div className="pd-story" onMouseMove={spot}>
                    <span className="pd-pill">Our approach</span>
                    <p>{project.approach}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ================= related projects ================= */}
      {related.length > 0 && (
        <section className="pd-section pd-alt">
          <div className="container-pl">
            <span className="pd-pill">More work</span>
            <h2 className="pd-h2">Related projects</h2>

            <div className="pd-related">
              {related.map((p) => {
                const d = isDigital(p);
                return (
                  <Link
                    key={p.id}
                    to={linkOf(p)}
                    className="fw-card"
                    style={{
                      '--accent': d ? '#b89bdd' : '#ffc756',
                      '--on': d ? '#1a1024' : '#2a1a05',
                      '--tint': d ? 'rgba(122,84,167,0.62)' : 'rgba(255,155,23,0.5)',
                    }}
                  >
                    <span className="fw-photo" style={bgOf(p) ? { backgroundImage: bgOf(p) } : undefined} />
                    <span className="fw-top">
                      {catOf(p) && <span className="fw-tag">{catOf(p)}</span>}
                      {p.year && <span className="fw-year">{p.year}</span>}
                    </span>
                    <span className="fw-bottom">
                      <span className="fw-name">{titleOf(p)}</span>
                    </span>
                    <span className="fw-go"><i className="bi bi-arrow-up-right"></i></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================= previous / next ================= */}
      {projects.length > 1 && (
        <section className="pd-section pd-tight">
          <div className="container-pl">
            <div className="pd-next">
              <Link to={linkOf(prev)} className="pd-nav" onMouseMove={spot}>
                <span className="pd-nav-label"><i className="bi bi-arrow-left"></i> Previous project</span>
                <span className="pd-nav-title">{titleOf(prev)}</span>
              </Link>
              <Link to={linkOf(next)} className="pd-nav pd-nav-right" onMouseMove={spot}>
                <span className="pd-nav-label">Next project <i className="bi bi-arrow-right"></i></span>
                <span className="pd-nav-title">{titleOf(next)}</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ================= closing call to action ================= */}
      <section className="pd-section pd-last">
        <div className="container-pl">
          <div className="pd-cta">
            <div>
              <span className="pd-pill">Your project</span>
              <h2 className="pd-h2 mb-0">Have a brief? Let's plan it.</h2>
            </div>
            <Link to="/contact" className="pd-btn">
              <span className="pd-btn-icon"><i className="bi bi-arrow-right"></i></span>
              Start a project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}