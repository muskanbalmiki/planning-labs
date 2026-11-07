import { useEffect, useRef, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import EnquiryForm from '../components/common/EnquiryForm';
import { getServiceBySlug } from '../data/services';
import { projects } from '../data/projects';
import { serviceSeed } from '../data/serviceApproach';

/*
  Content comes from the admin page "/services/<slug>".
  If the server can't be reached or nothing is saved, the built-in text is shown.
*/
const PAGE_API = 'http://localhost:5000/api/pages/content';
const pageSlugOf = (slug) => `/services/${slug}`;

const lines = (s = '') => String(s).split('\n').map((x) => x.trim()).filter(Boolean);
// "Title | Text" -> [title, text]  (extra "|" stay inside the text)
const parts = (s = '') =>
  lines(s).map((l) => {
    const [title, ...rest] = l.split('|');
    return [title.trim(), rest.join('|').trim()];
  });
const withIds = (list = []) => list.map((s, i) => ({ id: `seed-${i}`, hidden: false, ...s }));

const accents = {
  signal: { a1: '#ffc756', a2: '#ff9b17', on: '#2a1a05', glow: 'rgba(255, 155, 23, 0.38)', glow2: 'rgba(122, 84, 167, 0.35)' },
  current: { a1: '#b89bdd', a2: '#7a54a7', on: '#ffffff', glow: 'rgba(122, 84, 167, 0.5)', glow2: 'rgba(59, 123, 255, 0.28)' },
};

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

const catOf = (p) => p.category || p.service || '';
const imgOf = (p) => p.image || p.img || p.cover || p.thumbnail || '';
const titleOf = (p) => p.title || p.name || '';
const linkOf = (p) => `/work/${p.slug || p.id}`;

// video: YouTube / Vimeo link or an uploaded file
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

export default function ServiceDetail() {
  const { slug } = useParams();
  const result = getServiceBySlug(slug);

  const [sections, setSections] = useState(() => withIds(serviceSeed(slug)));
  const [step, setStep] = useState(0);
  const rowRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });

  useEffect(() => {
    setStep(0);
    setSections(withIds(serviceSeed(slug)));
    let live = true;
    fetch(`${PAGE_API}?slug=${encodeURIComponent(pageSlugOf(slug))}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((page) => {
        if (!live || !page) return;
        if (Array.isArray(page.sections) && page.sections.length) setSections(page.sections);
      })
      .catch(() => {});
    return () => { live = false; };
  }, [slug]);

  if (!result) return <Navigate to="/" replace />;
  const { vertical, ...service } = result;
  const svcName = service.name.toLowerCase();
  const isSignal = vertical.accent === 'signal';
  const a = isSignal ? accents.signal : accents.current;
  const vars = { '--sd-a1': a.a1, '--sd-a2': a.a2, '--sd-on': a.on, '--sd-glow': a.glow, '--sd-glow2': a.glow2 };

  const fill = (t = '') => String(t).replace(/\{service\}/gi, svcName);

  const related = projects.filter((p) => p.service === service.name);
  const fallbackProjects = projects.filter((p) => p.category === (isSignal ? 'experiential' : 'digital'));

  const heroMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const heroLeave = (e) => {
    e.currentTarget.style.setProperty('--px', 0);
    e.currentTarget.style.setProperty('--py', 0);
  };

  const onDown = (e) => {
    if (e.pointerType !== 'mouse' || !rowRef.current) return;
    drag.current = { down: true, startX: e.clientX, scroll: rowRef.current.scrollLeft, moved: false };
    rowRef.current.classList.add('is-dragging');
  };
  const onMove = (e) => {
    if (!drag.current.down || !rowRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    rowRef.current.scrollLeft = drag.current.scroll - dx;
  };
  const onUp = () => {
    drag.current.down = false;
    rowRef.current?.classList.remove('is-dragging');
  };
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };
  const nudge = (dir) => rowRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });

  /* ---------- one renderer per section type ---------- */
  const RENDER = {
    serviceHero: (d) => (
      <header
        className="sd-hero"
        onMouseMove={heroMove}
        onMouseLeave={heroLeave}
        style={d.image ? { backgroundImage: `url(${d.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
      >
        {d.video && (
          <video
            src={d.video}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
          />
        )}
        <span className="sd-glow g1" aria-hidden="true" />
        <span className="sd-glow g2" aria-hidden="true" />
        <div className="container-pl sd-hero-inner">
          <span className="sd-pill">{d.eyebrow || vertical.name}</span>
          <h1 className="sd-title">{d.heading || service.name}</h1>
          <p className="sd-lead">{d.text || service.summary}</p>
          <div className="sd-actions">
            <button type="button" className="sd-btn" onClick={() => goTo('sd-enquire')}>
              <span className="sd-btn-icon"><i className="bi bi-arrow-right"></i></span>
              {d.btn1Label || 'Start a project'}
            </button>
            <button type="button" className="sd-btn sd-btn-ghost" onClick={() => goTo('sd-approach')}>
              {d.btn2Label || 'See how we work'}
            </button>
          </div>
        </div>
      </header>
    ),

    approach: (d) => {
      const steps = parts(d.items).map(([title, text]) => ({ title, text: text || '' }));
      const cur = Math.min(step, Math.max(steps.length - 1, 0));
      const active = steps[cur];
      const tabKey = (e) => {
        if (!steps.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setStep((s) => (s + 1) % steps.length);
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setStep((s) => (s - 1 + steps.length) % steps.length);
      };
      return (
        <section className="sd-section" id="sd-approach">
          <div className="container-pl">
            <span className="sd-pill">{d.eyebrow || 'Our approach'}</span>
            <h2 className="sd-h2">{d.heading || `How we approach ${svcName}`}</h2>
            {d.text && <p className="sd-text sd-intro">{d.text}</p>}

            {active && (
              <div className="sd-process">
                <div className="sd-tabs" role="tablist" aria-label="Our process" onKeyDown={tabKey}>
                  {steps.map((p, i) => (
                    <button
                      key={p.title + i}
                      type="button"
                      role="tab"
                      id={`sd-tab-${i}`}
                      aria-selected={cur === i}
                      aria-controls="sd-panel"
                      tabIndex={cur === i ? 0 : -1}
                      className={`sd-tab${cur === i ? ' is-active' : ''}${i < cur ? ' is-done' : ''}`}
                      onClick={() => setStep(i)}
                      onMouseEnter={() => setStep(i)}
                    >
                      <span className="sd-tab-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="sd-tab-name">{p.title}</span>
                    </button>
                  ))}
                </div>

                <div className="sd-panel sd-card" id="sd-panel" role="tabpanel" aria-labelledby={`sd-tab-${cur}`}>
                  <div className="sd-progress" aria-hidden="true">
                    <span style={{ width: `${((cur + 1) / steps.length) * 100}%` }} />
                  </div>
                  <div className="sd-panel-body" key={cur}>
                    <span className="sd-panel-big" aria-hidden="true">{String(cur + 1).padStart(2, '0')}</span>
                    <h3 className="sd-panel-title">{active.title}</h3>
                    <p className="sd-panel-text">{active.text}</p>
                  </div>
                  <div className="sd-panel-nav">
                    <button type="button" className="sd-round" aria-label="Previous step" disabled={cur === 0} onClick={() => setStep(cur - 1)}>
                      <i className="bi bi-arrow-left"></i>
                    </button>
                    <span className="sd-count">Step {cur + 1} of {steps.length}</span>
                    <button type="button" className="sd-round" aria-label="Next step" disabled={cur === steps.length - 1} onClick={() => setStep(cur + 1)}>
                      <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      );
    },

    serviceMedia: (d) =>
      (d.heading || d.text || d.image || d.video) ? (
        <section className="sd-section">
          <div className="container-pl">
            {d.heading && <h2 className="sd-h2">{d.heading}</h2>}
            {d.text && <p className="sd-text sd-intro">{d.text}</p>}
            {d.image && (
              <img src={d.image} alt={d.imageAlt || ''} loading="lazy" style={{ maxWidth: '100%', borderRadius: 12 }} />
            )}
            <Media src={d.video} controls />
          </div>
        </section>
      ) : null,

    relatedWork: (d) => {
      const shown = (related.length ? related : fallbackProjects).slice(0, 6);
      if (!shown.length) return null;
      return (
        <section className="sd-section sd-section-alt">
          <div className="container-pl">
            <div className="sd-head-row">
              <div>
                <span className="sd-pill">{d.eyebrow || 'Related work'}</span>
                <h2 className="sd-h2 mb-0">{d.heading || 'Projects like this'}</h2>
              </div>
              <div className="sd-arrows">
                <button type="button" className="sd-round" aria-label="Scroll left" onClick={() => nudge(-1)}>
                  <i className="bi bi-arrow-left"></i>
                </button>
                <button type="button" className="sd-round" aria-label="Scroll right" onClick={() => nudge(1)}>
                  <i className="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>

          <div
            className="sd-row"
            ref={rowRef}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            onClickCapture={onClickCapture}
          >
            {shown.map((p) => {
              const digital = String(catOf(p)).toLowerCase().includes('digital');
              const img = imgOf(p);
              return (
                <Link
                  key={p.id}
                  to={linkOf(p)}
                  draggable={false}
                  className="fw-card"
                  style={{
                    '--accent': digital ? '#b89bdd' : '#ffc756',
                    '--on': digital ? '#1a1024' : '#2a1a05',
                    '--tint': digital ? 'rgba(122,84,167,0.62)' : 'rgba(255,155,23,0.5)',
                  }}
                >
                  <span className="fw-photo" style={img ? { backgroundImage: `url(${img})` } : undefined} />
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
        </section>
      );
    },

    enquiry: (d) => (
      <section className="sd-section" id="sd-enquire">
        <div className="container-pl">
          <div className="sd-cta">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <span className="sd-pill">{d.eyebrow || 'Enquire'}</span>
                <h2 className="sd-h2">{fill(d.heading) || `Ready to talk ${svcName}?`}</h2>
                <p className="sd-text mb-0">
                  {fill(d.text) || 'Share a few details and the right specialist on our team will follow up directly.'}
                </p>
              </div>
              <div className="col-lg-6">
                <div className="sd-form">
                  <EnquiryForm defaultService={service.slug} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    ),
  };

  return (
    <div className="sd-page" style={vars}>
      {sections
        .filter((s) => !s.hidden && RENDER[s.type])
        .map((s, i) => (
          <div key={s.id || i} style={{ display: 'contents' }}>
            {RENDER[s.type](s.data || {})}
          </div>
        ))}
    </div>
  );
}