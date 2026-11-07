import { clients } from '../../data/stats';

function LogoRow({ items, reverse = false }) {
  if (!items.length) return null;
  // repeated so one group is always wider than the screen
  const group = [...items, ...items];
  return (
    <div className="logo-row">
      <div className={`logo-track${reverse ? ' is-reverse' : ''}`}>
        {[0, 1].map((g) => (
          <div className="logo-group" key={g} aria-hidden={g === 1}>
            {group.map((c, i) => (
              <div className="logo-item" key={`${c.name}-${i}`}>
                <img src={c.logo} alt={g === 0 ? c.name : ''} loading="lazy" draggable={false} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// the admin photo list may hold plain links or objects: accept both
const urlOf = (x) => (typeof x === 'string' ? x : x?.url || x?.src || x?.path || '');
const nameOf = (x, i) => (typeof x === 'string' ? '' : x?.alt || x?.name || '') || `Client ${i + 1}`;

// `data` comes from the admin (Home page, "Our clients" section). Empty = the original logos.
export default function ClientLogos({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || 'Our clients';
  const heading = d.heading || 'Trusted by teams at';

  const typed = (Array.isArray(d.logos) ? d.logos : [])
    .map((x, i) => ({ name: nameOf(x, i), logo: urlOf(x) }))
    .filter((c) => c.logo);
  const list = typed.length ? typed : clients;

  const half = Math.ceil(list.length / 2);
  return (
    <section className="section client-section">
      <div className="container-pl">
        <div className="logo-head">
          <span className="logo-pill">{eyebrow}</span>
          <h2 className="logo-title">{heading}</h2>
        </div>
      </div>

      <div className="logo-rows">
        <LogoRow items={list.slice(0, half)} />
        <LogoRow items={list.slice(half)} reverse />
      </div>
    </section>
  );
}