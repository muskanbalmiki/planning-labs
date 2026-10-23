import { Link } from 'react-router-dom';
import { milestones, leadership } from '../data/milestones';

export default function Milestones() {
  return (
    <div className="ms-page">
      <header className="ms-hero">
        <div className="container-pl">
          <span className="cp-pill">Milestones</span>
          <h1 className="ms-title">Moments we've brought to life</h1>
          <p className="ms-lead">
            From award nights to stock exchange listings, here are some of the landmark events
            Planning Labs has produced and managed end to end.
          </p>
        </div>
      </header>

      <section className="ms-section">
        <div className="container-pl">
          <div className="row g-4">
            {milestones.map((m) => (
              <div key={m.id} className="col-md-6">
                <article className="ms-card">
                  <span className="ms-icon"><i className={`bi ${m.icon}`}></i></span>
                  <span className="ms-type">{m.type}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <div className="ms-meta">
                    {m.date && <span><i className="bi bi-calendar-event"></i> {m.date}</span>}
                    <span><i className="bi bi-geo-alt"></i> {m.venue}</span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ms-section">
        <div className="container-pl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <span className="cp-pill">Leadership recognition</span>
              <h2 className="ms-h2">{leadership.name}</h2>
              <p className="ms-role">{leadership.role}</p>
              <p>{leadership.text}</p>
            </div>
            <div className="col-lg-7">
              <div className="ms-video">
                <iframe
                  title={`${leadership.name} video`}
                  src={`https://www.youtube-nocookie.com/embed/${leadership.videoId}?start=${leadership.start}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ms-section ms-cta">
        <div className="container-pl">
          <h2 className="ms-h2">Planning something big?</h2>
          <Link to="/contact" className="pl-talk">
            Let's talk
            <span className="pl-talk-icon"><i className="bi bi-arrow-right"></i></span>
          </Link>
        </div>
      </section>
    </div>
  );
}