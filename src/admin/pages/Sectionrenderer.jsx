import { Link } from 'react-router-dom';

/*
  Public side. In your About page, fetch the page record (slug "/about") and render:

    <SectionRenderer sections={page.sections} />

  Hidden sections are skipped. Class names (pl-*) are placeholders:
  rename them to the ones your current About page already uses so the design stays identical.
*/

const lines = (s = '') => s.split('\n').map((x) => x.trim()).filter(Boolean);
const paras = (s = '') => s.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
const parts = (s = '') => lines(s).map((l) => l.split('|').map((x) => x.trim()));

function A({ to, className, children }) {
  if (!to || !children) return null;
  if (/^(https?:|#|mailto:)/.test(to)) return <a href={to} className={className}>{children}</a>;
  return <Link to={to} className={className}>{children}</Link>;
}

function Head({ d, level = 2 }) {
  const H = `h${level}`;
  return (
    <>
      {d.eyebrow && <p className="pl-eyebrow">{d.eyebrow}</p>}
      {(d.heading || d.accent) && (
        <H className="pl-h">
          {d.heading}
          {d.accent && <><br /><span className="pl-accent">{d.accent}</span></>}
        </H>
      )}
    </>
  );
}

const Tags = ({ text }) => (
  <div className="pl-tags">
    {lines(text).map((t) => <span key={t} className="pl-tag">{t}</span>)}
  </div>
);

// plays an uploaded video file, or embeds a YouTube / Vimeo link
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

const Paras = ({ text }) => paras(text).map((p, i) => <p key={i}>{p}</p>);

const RENDER = {
  hero: (d) => (
    <section className="pl-sec pl-hero">
      <div className="container-pl">
        <Head d={d} level={1} />
        <p>{d.text}</p>
        <A to={d.btn1Link} className="pl-talk">{d.btn1Label}</A>
        <A to={d.btn2Link} className="pl-link">{d.btn2Label}</A>
      </div>
    </section>
  ),

  intro: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-split">
        <div><Head d={d} /><Paras text={d.text} /></div>
        <div className="pl-stats">
          {parts(d.stats).map(([n, l]) => (
            <div key={n + l} className="pl-stat"><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </div>
    </section>
  ),

  twoCards: (d) => (
    <section className="pl-sec" id="vision">
      <div className="container-pl">
        <Head d={d} />
        <div className="pl-split">
          {[1, 2].map((n) => (
            <article key={n} className="pl-card">
              <p className="pl-eyebrow">{d[`c${n}Label`]}</p>
              <h3>{d[`c${n}Title`]}</h3>
              <Paras text={d[`c${n}Text`]} />
              <Tags text={d[`c${n}Tags`]} />
            </article>
          ))}
        </div>
      </div>
    </section>
  ),

  steps: (d) => (
    <section className="pl-sec">
      <div className="container-pl">
        <Head d={d} />
        <p>{d.text}</p>
        <div className="pl-grid4">
          {parts(d.items).map(([t, x], i) => (
            <div key={t} className="pl-card">
              <small>{String(i + 1).padStart(2, '0')}</small>
              <h3>{t}</h3>
              <p>{x}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  ),

  columns: (d) => (
    <section className="pl-sec">
      <div className="container-pl">
        <Head d={d} />
        <div className="pl-split">
          {[1, 2].map((n) => (
            <article key={n} className="pl-card">
              <h3>{d[`c${n}Title`]}</h3>
              <p>{d[`c${n}Text`]}</p>
              <ul>{lines(d[`c${n}List`]).map((li) => <li key={li}>{li}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  ),

  timeline: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-split">
        <div><Head d={d} /><p>{d.text}</p></div>
        <ol className="pl-timeline">
          {parts(d.items).map(([y, t, x]) => (
            <li key={y}><strong>{y}</strong><h4>{t}</h4><p>{x}</p></li>
          ))}
        </ol>
      </div>
    </section>
  ),

  profile: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-split pl-card">
        <div>
          <p className="pl-eyebrow">{d.eyebrow}</p>
          {d.photo && <img src={d.photo} alt={d.name} loading="lazy" style={{ maxWidth: '100%', borderRadius: 12 }} />}
          <h2>{d.name}</h2>
          <p className="pl-accent">{d.role}</p>
          <p>{d.bio}</p>
        </div>
        <div>
          <p className="pl-eyebrow">{d.sideLabel}</p>
          <h3>{d.sideHeading}</h3>
          <Paras text={d.sideText} />
        </div>
      </div>
    </section>
  ),

  team: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-split">
        <div>
          <Head d={d} />
          <p>{d.text}</p>
          <Tags text={d.teamTags} />
          {d.image && <img src={d.image} alt="" loading="lazy" style={{ maxWidth: '100%', borderRadius: 12 }} />}
          <Media src={d.video} controls />
        </div>
        <aside className="pl-card">
          <p className="pl-eyebrow">{d.presenceLabel}</p>
          <h3>{d.presenceHeading}</h3>
          <Tags text={d.locations} />
          <h4>{d.noteTitle}</h4>
          <p>{d.noteText}</p>
        </aside>
      </div>
    </section>
  ),

  ctaBanner: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-card" style={{ textAlign: 'center' }}>
        <Head d={d} />
        <p>{d.text}</p>
        <A to={d.btn1Link} className="pl-talk">{d.btn1Label}</A>
        <A to={d.btn2Link} className="pl-link">{d.btn2Label}</A>
      </div>
    </section>
  ),

  /* ---- your original section types ---- */
  banner: (d) => (
    <section className="pl-sec pl-hero" style={d.image ? { backgroundImage: `url(${d.image})`, backgroundSize: 'cover' } : undefined}>
      {d.video && <Media src={d.video} muted loop autoPlay />}
      <div className="container-pl">
        <h1>{d.heading}</h1>
        <p>{d.subheading}</p>
        <A to={d.buttonLink} className="pl-talk">{d.buttonText}</A>
        {d.image && <img src={d.image} alt={d.imageAlt || ''} hidden />}
      </div>
    </section>
  ),

  text: (d) => (
    <section className="pl-sec">
      <div className="container-pl">
        {d.heading && <h2>{d.heading}</h2>}
        <Paras text={d.body} />
      </div>
    </section>
  ),

  textImage: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-split" style={{ flexDirection: d.imageSide === 'left' ? 'row-reverse' : 'row' }}>
        <div>
          {d.heading && <h2>{d.heading}</h2>}
          <Paras text={d.body} />
          <A to={d.buttonLink} className="pl-talk">{d.buttonText}</A>
        </div>
        {d.image && <img src={d.image} alt={d.imageAlt || ''} loading="lazy" style={{ maxWidth: '100%', borderRadius: 12 }} />}
      </div>
    </section>
  ),

  video: (d) => (
    <section className="pl-sec">
      <div className="container-pl">
        {d.heading && <h2>{d.heading}</h2>}
        <Media src={d.videoUrl} controls />
        {d.caption && <p>{d.caption}</p>}
      </div>
    </section>
  ),

  cta: (d) => (
    <section className="pl-sec">
      <div className="container-pl pl-card" style={{ textAlign: 'center' }}>
        {d.heading && <h2>{d.heading}</h2>}
        <p>{d.body}</p>
        <A to={d.buttonLink} className="pl-talk">{d.buttonText}</A>
      </div>
    </section>
  ),
};

export default function SectionRenderer({ sections = [] }) {
  return (
    <>
      {sections
        .filter((s) => !s.hidden && RENDER[s.type])
        .map((s) => <div key={s.id}>{RENDER[s.type](s.data || {})}</div>)}
    </>
  );
}