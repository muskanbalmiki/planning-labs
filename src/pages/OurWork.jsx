import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects, industries } from '../data/projects';
import usePageSections, { getSection } from './usePageSections';
import { Sections } from './DynamicPage';

const lines = (s = '') => s.split('\n').map((x) => x.trim()).filter(Boolean);

// "Title | Category | Industry | Year | Service | photo1;photo2" -> project object
const parseProjects = (text = '') =>
  lines(text).map((l, i) => {
    const [title, category, industry, year, service, photos] = l.split('|').map((x) => x.trim());
    const images = (photos || '').split(';').map((x) => x.trim()).filter(Boolean);
    return {
      id: `ap-${i}`,
      title,
      category: (category || '').toLowerCase(),
      industry,
      year,
      service,
      images,
      image: images[0] || '',
    };
  });

/* ---- project helpers: if your data uses other field names, change them here ---- */
const catOf = (p) => p.category || p.service || '';
const titleOf = (p) => p.title || p.name || '';
// card image: never use the gradient `cover` here
const imgOf = (p) => p.image || p.img || p.thumbnail || (p.images && p.images[0]) || '';
// slider images: `images` array, else the single image, else the gradient
const slidesOf = (p) => {
  if (Array.isArray(p.images) && p.images.length) return p.images;
  return [p.image || p.cover].filter(Boolean);
};
// works for image paths and for CSS gradients
const bgOf = (v) => (/gradient\(|^url\(/.test(v) ? v : `url(${v})`);

export default function OurWork() {
  const [category, setCategory] = useState('all');
  const [industry, setIndustry] = useState('all');

  // text edited in the admin (page "/our-work"). Until it loads, the old text below is used.
  const saved = usePageSections('/our-work');
  const hero = getSection(saved, 'hero', {
    eyebrow: 'Our work',
    heading: 'Work across experiential and digital, filtered your way',
    accent: '',
    text: 'Pick a discipline or an industry and see only the projects that matter to you.',
  });
  const cta = getSection(saved, 'ctaBanner', {
    eyebrow: 'Next project',
    heading: "Have a brief? Let's plan it.",
    accent: '',
    text: '',
    btn1Label: "Let's talk",
    btn1Link: '/contact',
  });

  // "Project cards" section from the admin (filter names + projects)
  const gd = useMemo(() => {
    const g = (saved || []).find((s) => s.type === 'projectGrid' && !s.hidden);
    return (g && g.data) || {};
  }, [saved]);

  const gridItems = useMemo(() => (gd.items ? parseProjects(gd.items) : null), [gd]);
  const allProjects = gridItems || projects;

  const categoryFilters = [
    { key: 'all', label: gd.allLabel || 'All Work' },
    { key: 'experiential', label: gd.expLabel || 'Experiential' },
    { key: 'digital', label: gd.digLabel || 'Digital' },
  ];
  const allIndLabel = gd.allIndLabel || 'All Industries';

  const allIndustries = useMemo(() => {
    const custom = lines(gd.industries);
    if (custom.length) return custom;
    if (gridItems) return [...new Set(gridItems.map((p) => p.industry).filter(Boolean))];
    return industries;
  }, [gd, gridItems]);

  // card tag: use the filter name the admin gave to that category
  const tagOf = (p) => {
    const f = categoryFilters.find((c) => c.key === String(p.category).toLowerCase());
    return f && f.key !== 'all' ? f.label : catOf(p);
  };

  // any other section added in the admin (text, images, video...) is shown under the project cards
  const extra = (saved || []).filter((s) => !['hero', 'ctaBanner', 'projectGrid'].includes(s.type));

  // gallery window
  const [active, setActive] = useState(null); // the project that is open
  const [slide, setSlide] = useState(0);
  const [touchX, setTouchX] = useState(null);

  const slides = active ? slidesOf(active) : [];

  const filtered = useMemo(() => {
    return allProjects.filter((p) => {
      const catOk = category === 'all' || p.category === category;
      const indOk = industry === 'all' || p.industry === industry;
      return catOk && indOk;
    });
  }, [category, industry, allProjects]);

  const reset = () => {
    setCategory('all');
    setIndustry('all');
  };

  const openProject = (p) => {
    setActive(p);
    setSlide(0);
  };
  const closeProject = () => setActive(null);
  const go = (dir) => setSlide((s) => (s + dir + slides.length) % slides.length);

  // Esc closes, arrow keys change the image, page behind stops scrolling
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setSlide((s) => (s + 1) % slides.length);
      if (e.key === 'ArrowLeft') setSlide((s) => (s - 1 + slides.length) % slides.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, slides.length]);

  // swipe on touch screens
  const onTouchEnd = (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    setTouchX(null);
  };

  // glow in the hero follows the mouse
  const heroMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <div className="ow-page">
      {/* ================= hero (text from the admin) ================= */}
      <header className="ow-hero" onMouseMove={heroMove}>
        <span className="ow-glow g1" aria-hidden="true" />
        <span className="ow-glow g2" aria-hidden="true" />
        <div className="container-pl ow-hero-inner">
          {hero.eyebrow && <span className="ow-pill">{hero.eyebrow}</span>}
          <h1 className="ow-title">
            {hero.heading}
            {hero.accent && <> <span>{hero.accent}</span></>}
          </h1>
          {hero.text && <p className="ow-lead">{hero.text}</p>}
        </div>
      </header>

      {/* ================= filters + cards (from the admin "Project cards" section) ================= */}
      <section className="ow-section">
        <div className="container-pl">
          <div className="ow-filters">
            <div className="ow-filter-row" role="group" aria-label="Filter by discipline">
              {categoryFilters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`ow-chip is-${f.key}${category === f.key ? ' is-active' : ''}`}
                  aria-pressed={category === f.key}
                  onClick={() => setCategory(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="ow-filter-row ow-scroll" role="group" aria-label="Filter by industry">
              <button
                type="button"
                className={`ow-chip ow-chip-sm${industry === 'all' ? ' is-active' : ''}`}
                aria-pressed={industry === 'all'}
                onClick={() => setIndustry('all')}
              >
                {allIndLabel}
              </button>
              {allIndustries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  className={`ow-chip ow-chip-sm${industry === ind ? ' is-active' : ''}`}
                  aria-pressed={industry === ind}
                  onClick={() => setIndustry(ind)}
                >
                  {ind}
                </button>
              ))}
            </div>

            <div className="ow-meta" aria-live="polite">
              <span>
                Showing <b>{filtered.length}</b> {filtered.length === 1 ? 'project' : 'projects'}
              </span>
              {(category !== 'all' || industry !== 'all') && (
                <button type="button" className="ow-clear" onClick={reset}>
                  Clear filters <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="ow-empty">
              <h3>No projects match these filters yet</h3>
              <p>Try a different combination, or start again from all work.</p>
              <button type="button" className="ow-btn" onClick={reset}>
                <span className="ow-btn-icon"><i className="bi bi-arrow-counterclockwise"></i></span>
                Show all work
              </button>
            </div>
          ) : (
            <div className="ow-grid" key={`${category}-${industry}`}>
              {filtered.map((p) => {
                const digital = String(catOf(p)).toLowerCase().includes('digital');
                const img = imgOf(p);
                return (
                  <button
                    key={p.id}
                    type="button"
                    className="fw-card"
                    onClick={() => openProject(p)}
                    aria-label={`Open ${titleOf(p)} gallery`}
                    style={{
                      '--accent': digital ? '#b89bdd' : '#ffc756',
                      '--on': digital ? '#1a1024' : '#2a1a05',
                      '--tint': digital ? 'rgba(122,84,167,0.62)' : 'rgba(255,155,23,0.5)',
                    }}
                  >
                    <span className="fw-photo" style={{ backgroundImage: img ? `url(${img})` : p.cover }} />

                    <span className="fw-top">
                      {tagOf(p) && <span className="fw-tag">{tagOf(p)}</span>}
                      {p.year && <span className="fw-year">{p.year}</span>}
                    </span>

                    <span className="fw-bottom">
                      <span className="fw-name">{titleOf(p)}</span>
                    </span>

                    <span className="fw-go"><i className="bi bi-arrows-fullscreen"></i></span>
                  </button>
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
      <section className="ow-section ow-last">
        <div className="container-pl">
          <div className="ow-cta">
            <div>
              {cta.eyebrow && <span className="ow-pill">{cta.eyebrow}</span>}
              <h2 className="ow-h2">
                {cta.heading}
                {cta.accent && <> <span>{cta.accent}</span></>}
              </h2>
              {cta.text && <p>{cta.text}</p>}
            </div>
            {cta.btn1Label && (
              <Link to={cta.btn1Link || '/contact'} className="ow-btn">
                <span className="ow-btn-icon"><i className="bi bi-arrow-right"></i></span>
                {cta.btn1Label}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ================= gallery window ================= */}
      {active && (
        <div className="ow-modal" role="dialog" aria-modal="true" aria-label={titleOf(active)} onClick={closeProject}>
          <div
            className="ow-modal-box"
            onClick={(e) => e.stopPropagation()}
            style={{ '--accent': String(catOf(active)).toLowerCase().includes('digital') ? '#b89bdd' : '#ffc756' }}
          >
            <button type="button" className="ow-modal-close" aria-label="Close" onClick={closeProject}>
              <i className="bi bi-x-lg"></i>
            </button>

            <div
              className="ow-stage"
              onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
              onTouchEnd={onTouchEnd}
            >
              <div
                key={slide}
                className="ow-slide"
                style={{ backgroundImage: bgOf(slides[slide]) }}
                role="img"
                aria-label={`${titleOf(active)}, image ${slide + 1} of ${slides.length}`}
              />
              {slides.length > 1 && (
                <>
                  <button type="button" className="ow-nav prev" aria-label="Previous image" onClick={() => go(-1)}>
                    <i className="bi bi-arrow-left"></i>
                  </button>
                  <button type="button" className="ow-nav next" aria-label="Next image" onClick={() => go(1)}>
                    <i className="bi bi-arrow-right"></i>
                  </button>
                  <span className="ow-count">{slide + 1} / {slides.length}</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}