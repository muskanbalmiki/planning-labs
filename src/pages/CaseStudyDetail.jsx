import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getCaseStudyById } from '../data/caseStudies';
import { mergeCaseDetail } from '../admin/Pageseeds';
import { API_BASE } from '../admin/adminUpload';

/*
  Every case study is edited in the admin on the "Case Studies" page, inside its card
  (card on the list page + detail page in one place). This page reads that card.
  What a card does not hold yet comes from data/caseStudies.js, so the page never goes blank.
*/

const lines = (s = '') => s.split('\n').map((x) => x.trim()).filter(Boolean);

// the cards saved in the admin are JSON text
const parseCards = (text) => {
  try {
    const a = JSON.parse(text);
    return Array.isArray(a) ? a : null;
  } catch (e) {
    return null;
  }
};

// the article is plain text:  ## heading,  - bullet,  anything else = paragraph
function Article({ text }) {
  const out = [];
  let list = [];
  const flush = (k) => {
    if (list.length) {
      out.push(<ul className="ind-list" key={`u${k}`}>{list.map((li, i) => <li key={i}>{li}</li>)}</ul>);
      list = [];
    }
  };
  lines(text).forEach((l, i) => {
    if (l.startsWith('- ')) {
      list.push(l.slice(2));
      return;
    }
    flush(i);
    if (l.startsWith('## ')) out.push(<h2 className="ind-h" key={i}>{l.slice(3)}</h2>);
    else out.push(<p className="ind-p" key={i}>{l}</p>);
  });
  flush('end');
  return out;
}

export default function CaseStudyDetail() {
  const { id } = useParams();
  const cs = getCaseStudyById(id); // the case study in data/caseStudies.js (missing for one made only in the admin)
  const [listSections, setListSections] = useState(null); // sections of the Case Studies page
  const [loaded, setLoaded] = useState(false);
  const [openIdx, setOpenIdx] = useState(null); // which photo is open in the viewer

  // back to top + load the Case Studies page (it holds all the cards)
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setOpenIdx(null);
  }, [id]);

  useEffect(() => {
    let live = true;
    fetch(`${API_BASE}/api/pages/content?slug=${encodeURIComponent('/case-studies')}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((p) => {
        if (live && p && Array.isArray(p.sections)) setListSections(p.sections);
      })
      .catch(() => {})
      .finally(() => live && setLoaded(true));
    return () => { live = false; };
  }, []);

  // the card of this case study, and the shared closing-block text
  const gridSec = (listSections || []).find((s) => s.type === 'caseGrid' && !s.hidden);
  const g = (gridSec && gridSec.data) || {};
  const cards = parseCards(g.items);
  const card = cards ? cards.find((c) => c.id === id) : null;

  // everything the page shows: the card, else data/caseStudies.js
  const base = card || (cs ? { id: cs.id, vertical: cs.vertical, title: cs.title, cover: cs.cover } : {});
  const d = {
    ...mergeCaseDetail(base),
    title: base.title || '',
    vertical: base.vertical || '',
    cover: base.cover || (cs && cs.cover) || '',
  };
  const gallery = lines(d.gallery);
  const sideImgs = gallery.slice(0, 3); // first 3 sit beside the text
  const moreImgs = gallery.slice(3);    // everything after that goes in a grid below

  // photo viewer: Esc closes, arrow keys move between photos
  useEffect(() => {
    if (openIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIdx(null);
      if (e.key === 'ArrowRight') setOpenIdx((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setOpenIdx((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIdx, gallery.length]);

  if (!card && !cs && !loaded) return null;
  if (!card && !cs) return <Navigate to="/case-studies" replace />;

  const digital = String(d.vertical).toLowerCase().includes('digital');

  // closing block (shared by all case studies, edited on the Case Studies page)
  const ctaHeadingRaw = g.ctaHeading || 'Planning something similar to {client}?';
  const ctaHeading = d.client
    ? ctaHeadingRaw.replace('{client}', d.client)
    : ctaHeadingRaw.replace(/\s*to \{client\}/, '').replace('{client}', '');
  const ctaEyebrow = g.ctaEyebrow || 'Your turn';
  const ctaButton = g.ctaButton || 'Talk to our team';
  const ctaLink = g.ctaLink || '/contact';

  const heroBg = d.heroImage ? `url("${encodeURI(d.heroImage)}")` : d.cover;

  return (
    <div className={`ind-page cs-page${digital ? ' is-digital' : ''}`}>
      {/* ================= hero ================= */}
      <header className="ind-hero">
        <div className="ind-hero-bg" style={{ backgroundImage: heroBg }} aria-hidden="true" />
        <div className="container-pl ind-hero-inner">
          <span className="ind-tag">Case study{d.industry ? ` · ${d.industry}` : ''}</span>
          <h1 className="ind-title">{d.title}</h1>
          {d.client && <p className="ind-meta">Client: {d.client}</p>}
        </div>
      </header>

      {/* ================= written content + first 3 images on the right ================= */}
      {(d.summary || d.body || sideImgs.length > 0) && (
        <section className="ind-section csd2-section">
          <div className="container-pl">
            <div className={`csd2-grid${sideImgs.length ? ' has-media' : ''}`}>
              <article className="ind-article csd2-text">
                {d.summary && <p className="ind-intro">{d.summary}</p>}
                <Article text={d.body} />
              </article>

              {sideImgs.length > 0 && (
                <aside className="csd2-media">
                  {sideImgs.map((src, i) => (
                    <figure key={src + i} className="csd2-shot">
                      <button
                        type="button"
                        className="csd2-open"
                        onClick={() => setOpenIdx(i)}
                        aria-label={`Open photo ${i + 1}`}
                      >
                        <img src={src} alt={`${d.title}, image ${i + 1}`} loading="lazy" />
                      </button>
                    </figure>
                  ))}
                </aside>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ================= more photos (4th image onwards) ================= */}
      {moreImgs.length > 0 && (
        <section className="ind-section csd2-more">
          <div className="container-pl">
            {d.moreHeading && <h2 className="ind-h">{d.moreHeading}</h2>}
            <div className="csd2-gallery">
              {moreImgs.map((src, i) => (
                <button
                  type="button"
                  key={src + i}
                  className="csd2-tile"
                  onClick={() => setOpenIdx(i + sideImgs.length)}
                  aria-label={`Open photo ${i + sideImgs.length + 1}`}
                >
                  <img src={src} alt={`${d.title}, image ${i + sideImgs.length + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= closing call to action ================= */}
      <section className="cs-section cs-last">
        <div className="container-pl">
          <div className="cs-cta">
            <div>
              <span className="cs-pill">{ctaEyebrow}</span>
              <h2 className="cs-h2">{ctaHeading}</h2>
            </div>
            <Link to={ctaLink} className="cs-btn">
              <span className="cs-btn-icon"><i className="bi bi-arrow-right"></i></span>
              {ctaButton}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= photo viewer ================= */}
      {openIdx !== null && gallery[openIdx] && (
        <div className="csd-lightbox" role="dialog" aria-modal="true" onClick={() => setOpenIdx(null)}>
          <button type="button" className="csd-lb-close" aria-label="Close" onClick={() => setOpenIdx(null)}>
            ×
          </button>
          {gallery.length > 1 && (
            <button
              type="button"
              className="csd-lb-nav prev"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIdx((openIdx - 1 + gallery.length) % gallery.length);
              }}
            >
              ‹
            </button>
          )}
          <img
            src={gallery[openIdx]}
            alt={`${d.title}, image ${openIdx + 1}`}
            onClick={(e) => e.stopPropagation()}
          />
          {gallery.length > 1 && (
            <button
              type="button"
              className="csd-lb-nav next"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setOpenIdx((openIdx + 1) % gallery.length);
              }}
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  );
}