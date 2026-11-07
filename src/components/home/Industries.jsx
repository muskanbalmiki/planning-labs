import { industries as defaults } from '../../data/projects';

// `data` comes from the admin (Home page, "Industries served" section). Empty = the original content.
export default function Industries({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'Industries served';
  const line1 = d.heading1 || 'Built for brands';
  const line2 = d.heading2 || 'across industries.';
  const lede =
    d.text ||
    'From real estate to healthcare, we plan every campaign around how each category actually buys.';

  // one industry per line in the admin; empty = the list from the data file
  const typed = String(d.list || '')
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
  const list = typed.length ? typed : defaults;

  return (
    <section className="section industries-section">
      <div className="container-pl">
        <div className="ind-grid">
          {/* left: statement */}
          <div className="ind-left">
            <span className="ind-pill">{eyebrow}</span>
            <h2 className="ind-title">
              <span>{line1}</span>
              <span className="ind-soft">{line2}</span>
            </h2>
            <p className="ind-lede">{lede}</p>
          </div>

          {/* right: numbered list */}
          <ul className="ind-list">
            {list.map((item, i) => {
              const label = typeof item === 'string' ? item : item.name;
              return (
                <li
                  key={i}
                  className="ind-row"
                  style={{ '--accent': i % 2 ? '#b89bdd' : '#ffc756' }}
                >
                  <span className="ind-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ind-name">{label}</span>
                  <span className="ind-go">
                    <i className="bi bi-arrow-up-right"></i>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}