import { Link } from 'react-router-dom';
import { milestones, leadership } from '../../data/milestones';

export default function MilestonesPreview() {
  return (
    <section className="ms-section ms-home">
      <div className="container-pl">
        <span className="cp-pill">Milestones</span>
        <h2 className="ms-h2">Moments we've brought to life</h2>

        <div className="row g-4 mt-1">
          {milestones.map((m) => (
            <div key={m.id} className="col-md-6 col-lg-3">
              <article className="ms-card">
                <span className="ms-icon"><i className={`bi ${m.icon}`}></i></span>
                <span className="ms-type">{m.type}</span>
                <h3>{m.title}</h3>
                <div className="ms-meta">
                  <span><i className="bi bi-geo-alt"></i> {m.venue}</span>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="ms-strip">
          <p>
            <strong>{leadership.name}</strong> has been conferred an Honorary Doctorate for over a
            decade of entrepreneurial impact in marketing and leadership.
          </p>
          <Link to="/milestones" className="ms-link">
            See all milestones <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}