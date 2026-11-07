import { useEffect, useRef } from 'react';
import { testimonials as defaults } from '../../data/testimonials';

const initials = (name = '') =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const lines = (s = '') => String(s).split('\n').map((x) => x.trim()).filter(Boolean);

// "Name | Role | Quote"  (extra | stay inside the quote)
const parse = (line, i) => {
  const [name = '', role = '', ...q] = line.split('|');
  return { id: `t-${i}`, name: name.trim(), role: role.trim(), quote: q.join('|').trim() };
};

// `data` comes from the admin (Home page, "Testimonials" section). Empty = the original ones.
export default function Testimonials({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'Client Voices';
  const heading = d.heading || 'What our clients say';

  const typed = lines(d.items).map(parse).filter((t) => t.quote);
  const list = typed.length ? typed : defaults;

  const gridRef = useRef(null);

  // fade cards in as they scroll into view
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.tc-card');
    if (!cards) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [list.length]);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section className="section section-dark">
      <div className="container-pl">
        <div className="sh-block">
          <span className="sh-kicker">{eyebrow}</span>
          <h2 className="sh-title">{heading}</h2>
        </div>

        <div className="row g-4 tc-grid" ref={gridRef}>
          {list.map((t, i) => (
            <div key={t.id ?? i} className="col-md-6">
              <article
                className="tc-card"
                style={{ '--delay': `${i * 0.12}s` }}
                onMouseMove={handleMove}
              >
                <span className="tc-spot" />
                <span className="tc-line" />

                <i className="bi bi-quote tc-quote"></i>
                <p className="tc-text">{t.quote}</p>

                <div className="tc-person">
                  <span className="tc-avatar">{initials(t.name)}</span>
                  <div>
                    <div className="tc-name">{t.name}</div>
                    <div className="tc-role">{t.role}</div>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}