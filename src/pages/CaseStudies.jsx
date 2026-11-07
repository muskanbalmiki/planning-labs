import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../data/caseStudies';
import usePageSections, { getSection } from './usePageSections';
import { Sections } from './DynamicPage';

const isDigital = (c) => String(c.vertical).toLowerCase().includes('digital');

// card picture: if the case study has an `image`, show it on top of the gradient
// (so a missing or broken photo still shows the gradient). No `image` = gradient only.
const coverStyle = (c) =>
  c.image
    ? { backgroundImage: `url("${encodeURI(c.image)}")${c.cover ? `, ${c.cover}` : ''}` }
    : { background: c.cover };

// the cards saved in the admin are JSON text
const parseCards = (text) => {
  try {
    const a = JSON.parse(text);
    return Array.isArray(a) ? a : null;
  } catch (e) {
    return null;
  }
};

// sections left over from an earlier version of this page: they belong to the detail pages
const isLegacy = (s) =>
  (s.type === 'text' && s.data && s.data.heading === 'More from the event') ||
  (s.type === 'ctaBanner' && String((s.data && s.data.heading) || '').includes('{client}'));

export default function CaseStudies() {
  const [vertical, setVertical] = useState('all');

  // text and cards edited in the admin (page "/case-studies"). Until it loads, data/caseStudies.js is used.
  const saved = usePageSections('/case-studies');
  const hero = getSection(saved, 'hero', {
    eyebrow: 'Case studies',
    heading: 'The brief, the approach, the numbers',
    accent: '',
    text: 'A closer look at how we planned, built and measured some of our projects.',
  });
  const grid = getSection(saved, 'caseGrid', {});
  const allLabel = grid.allLabel || 'All';

  const cards = useMemo(
    () =>
      parseCards(grid.items) ||
      caseStudies.map((c) => ({
        id: c.id,
        vertical: c.vertical,
        title: c.title,
        text: c.challenge,
        image: c.image,
        cover: c.cover,
        results: c.results,
      })),
    [grid.items]
  );

  // filter buttons are built from the cards, so nothing is hard-coded
  const verticals = useMemo(() => [...new Set(cards.map((c) => c.vertical).filter(Boolean))], [cards]);
  const shown = vertical === 'all' ? cards : cards.filter((c) => c.vertical === vertical);

  // any other section added in the admin (text, images, video...) is shown under the cards
  const extra = (saved || []).filter((s) => !['hero', 'caseGrid'].includes(s.type) && !isLegacy(s));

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
    <div className="cs-page">
      {/* ================= hero (text from the admin) ================= */}
      <header className="cs-hero" onMouseMove={heroMove}>
        <span className="cs-glow g1" aria-hidden="true" />
        <span className="cs-glow g2" aria-hidden="true" />
        <div className="container-pl cs-hero-inner">
          {hero.eyebrow && <span className="cs-pill">{hero.eyebrow}</span>}
          <h1 className="cs-title">
            {hero.heading}
            {hero.accent && <> <span>{hero.accent}</span></>}
          </h1>
          {hero.text && <p className="cs-lead">{hero.text}</p>}
        </div>
      </header>

      {/* ================= list (cards from the admin) ================= */}
      <section className="cs-section">
        <div className="container-pl">
          {verticals.length > 1 && (
            <div className="cs-filters" role="group" aria-label="Filter case studies">
              <button
                type="button"
                className={`cs-chip${vertical === 'all' ? ' is-active' : ''}`}
                aria-pressed={vertical === 'all'}
                onClick={() => setVertical('all')}
              >
                {allLabel}
              </button>
              {verticals.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`cs-chip${vertical === v ? ' is-active' : ''}${String(v).toLowerCase().includes('digital') ? ' is-digital' : ''}`}
                  aria-pressed={vertical === v}
                  onClick={() => setVertical(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          )}

          <div className="cs-list" key={vertical}>
            {shown.map((c, i) => {
              const digital = isDigital(c);
              return (
                <Link
                  key={`${c.id}-${i}`}
                  to={c.id ? `/case-studies/${c.id}` : '/case-studies'}
                  className={`cs-item${digital ? ' is-digital' : ''}`}
                  onMouseMove={spot}
                >
                  <div className="cs-cover" style={coverStyle(c)} />

                  <div className="cs-body">
                    <span className="cs-badge">{c.vertical}</span>
                    <h3 className="cs-item-title">{c.title}</h3>
                    <p className="cs-item-text">{c.text}</p>

                    {Array.isArray(c.results) && c.results.length > 0 && (
                      <div className="cs-results">
                        {c.results.map((r, k) => (
                          <div key={k} className="cs-result">
                            <b>{r.value}</b>
                            <span>{r.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <span className="cs-go"><i className="bi bi-arrow-up-right"></i></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= extra sections added in the admin ================= */}
      {extra.length > 0 && (
        <div className="pab-page">
          <Sections sections={extra} />
        </div>
      )}
    </div>
  );
}