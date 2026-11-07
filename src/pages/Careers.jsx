import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { jobs } from '../data/jobs';
import usePageSections, { getSection } from './usePageSections';
import { Sections } from './DynamicPage';

const defaultPerks = [
  { icon: 'bi-lightbulb', title: 'Cross-discipline work', text: 'Move between experiential and digital briefs instead of sitting in one silo.' },
  { icon: 'bi-tools', title: 'In-house production', text: 'Fabrication, edit and media desks on-site — see your work built, not just briefed.' },
  { icon: 'bi-graph-up-arrow', title: 'Real ownership', text: 'Client-facing roles from early on, with senior support when you need it.' },
];

// perks saved in the admin: one per line  ->  icon | Title | Text
const parsePerks = (text) => {
  const list = (text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [icon, title, ...rest] = l.split('|').map((x) => x.trim());
      return { icon: icon || 'bi-lightbulb', title: title || '', text: rest.join(' | ') };
    });
  return list.length ? list : null;
};

// the roles saved in the admin are JSON text
const parseJobs = (text) => {
  try {
    const a = JSON.parse(text);
    return Array.isArray(a) ? a : null;
  } catch (e) {
    return null;
  }
};

/* ---- job helpers: if your jobs data uses other field names, change them here ---- */
const titleOf = (j) => j.title || j.role || j.name || 'Open role';
const deptOf = (j) => j.department || '';
const locOf = (j) => j.location || '';
const typeOf = (j) => j.type || j.employmentType || '';
const expOf = (j) => j.experience || j.exp || '';
const textOf = (j) => j.summary || j.description || j.about || '';

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

// Default Indeed link. Change it in the admin (Open roles section) once you have your company page URL.
const INDEED_URL = 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-title-webapp';

export default function Careers() {
  const [dept, setDept] = useState('All');
  const [openId, setOpenId] = useState(null);

  // text and roles edited in the admin (page "/careers"). Until it loads, the old text and data/jobs.js are used.
  const saved = usePageSections('/careers');
  const hero = getSection(saved, 'hero', {
    eyebrow: 'Join Planning Labs',
    heading: 'Build brand moments for a living',
    accent: '',
    text: 'Work on experiential and digital briefs side by side, with the people who build them.',
    btn1Label: 'See open roles',
  });
  const perks = parsePerks(getSection(saved, 'perks', {}).items) || defaultPerks;
  const jl = getSection(saved, 'jobList', {});
  const cta = getSection(saved, 'ctaBanner', {
    eyebrow: 'Not listed?',
    heading: "Don't see your role? Tell us what you do best.",
    accent: '',
    text: '',
    btn1Label: 'Get in touch',
    btn1Link: '/contact',
  });

  const allLabel = jl.allLabel || 'All';
  const roles = useMemo(() => parseJobs(jl.items) || jobs, [jl.items]);
  const applyUrlOf = (j) => j.applyUrl || j.indeedUrl || jl.applyUrl || INDEED_URL;

  const departments = useMemo(() => ['All', ...new Set(roles.map((j) => j.department).filter(Boolean))], [roles]);
  const counts = useMemo(() => {
    const c = { All: roles.length };
    roles.forEach((j) => {
      c[j.department] = (c[j.department] || 0) + 1;
    });
    return c;
  }, [roles]);

  const filtered = useMemo(
    () => (dept === 'All' ? roles : roles.filter((j) => j.department === dept)),
    [dept, roles]
  );

  // any other section added in the admin (text, images, video...) is shown above the closing block
  const extra = (saved || []).filter((s) => !['hero', 'perks', 'jobList', 'ctaBanner'].includes(s.type));

  const pick = (d) => {
    setDept(d);
    setOpenId(null);
  };

  const heroMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  // light follows the cursor on each card
  const spot = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="car-page">
      {/* ================= hero (text from the admin) ================= */}
      <header className="car-hero" onMouseMove={heroMove}>
        <span className="car-glow g1" aria-hidden="true" />
        <span className="car-glow g2" aria-hidden="true" />
        <div className="container-pl car-hero-inner">
          {hero.eyebrow && <span className="car-pill">{hero.eyebrow}</span>}
          <h1 className="car-title">
            {hero.heading}
            {hero.accent && <> <span>{hero.accent}</span></>}
          </h1>
          {hero.text && <p className="car-lead">{hero.text}</p>}
          <button type="button" className="car-btn" onClick={() => goTo('car-roles')}>
            <span className="car-btn-icon"><i className="bi bi-arrow-down"></i></span>
            {hero.btn1Label || 'See open roles'} ({roles.length})
          </button>
        </div>
      </header>

      {/* ================= why join (cards from the admin) ================= */}
      <section className="car-section">
        <div className="container-pl">
          <div className="car-perks">
            {perks.map((p, i) => (
              <div key={`${p.title}-${i}`} className="car-perk" onMouseMove={spot}>
                <span className="car-icon"><i className={`bi ${p.icon}`}></i></span>
                <h3 className="car-perk-title">{p.title}</h3>
                <p className="car-perk-text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= open roles (from the admin) ================= */}
      <section className="car-section car-alt" id="car-roles">
        <div className="container-pl">
          <div className="car-head">
            <div>
              <span className="car-pill">{jl.eyebrow || 'Open roles'}</span>
              <h2 className="car-h2">
                {filtered.length} {filtered.length === 1 ? 'role' : 'roles'} open
              </h2>
            </div>

            <div className="car-chips" role="group" aria-label="Filter by department">
              {departments.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`car-chip${dept === d ? ' is-active' : ''}`}
                  aria-pressed={dept === d}
                  onClick={() => pick(d)}
                >
                  {d === 'All' ? allLabel : d} <em>{counts[d]}</em>
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="car-empty">
              <h3>{jl.emptyTitle || 'No open roles in this team right now'}</h3>
              <p>{jl.emptyText || "Check another department, or send us your CV and we'll keep it on file."}</p>
            </div>
          ) : (
            <div className="car-list" key={dept}>
              {filtered.map((j, idx) => {
                const jid = j.id || `r${idx}`;
                const open = openId === jid;
                const meta = [locOf(j), typeOf(j), expOf(j)].filter(Boolean);
                return (
                  <div key={jid} className={`car-job${open ? ' is-open' : ''}`} onMouseMove={spot}>
                    <button
                      type="button"
                      className="car-job-head"
                      aria-expanded={open}
                      aria-controls={`car-panel-${jid}`}
                      onClick={() => setOpenId(open ? null : jid)}
                    >
                      <span className="car-job-main">
                        {deptOf(j) && <span className="car-tag">{deptOf(j)}</span>}
                        <span className="car-job-title">{titleOf(j)}</span>
                        {meta.length > 0 && (
                          <span className="car-meta">
                            {meta.map((m) => <span key={m}>{m}</span>)}
                          </span>
                        )}
                      </span>
                      <span className="car-toggle" aria-hidden="true"><i className="bi bi-plus-lg"></i></span>
                    </button>

                    <div className="car-panel" id={`car-panel-${jid}`} role="region">
                      <div className="car-panel-inner">
                        {textOf(j) && <p className="car-job-text">{textOf(j)}</p>}
                        <a
                          href={applyUrlOf(j)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="car-btn car-btn-sm"
                        >
                          <span className="car-btn-icon">
                            <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
                          </span>
                          {jl.applyLabel || 'Apply on Indeed'}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= extra sections added in the admin ================= */}
      {extra.length > 0 && (
        <div className="pab-page">
          <Sections sections={extra} />
        </div>
      )}

      {/* ================= closing call to action (text from the admin) ================= */}
      <section className="car-section car-last">
        <div className="container-pl">
          <div className="car-cta">
            <div>
              {cta.eyebrow && <span className="car-pill">{cta.eyebrow}</span>}
              <h2 className="car-h2 mb-0">
                {cta.heading}
                {cta.accent && <> <span>{cta.accent}</span></>}
              </h2>
              {cta.text && <p>{cta.text}</p>}
            </div>
            {cta.btn1Label && (
              <Link to={cta.btn1Link || '/contact'} className="car-btn">
                <span className="car-btn-icon"><i className="bi bi-arrow-right"></i></span>
                {cta.btn1Label}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}