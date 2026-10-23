import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getJobById } from '../data/jobs';

export default function JobDetail() {
  const { id } = useParams();
  const job = getJobById(id);
  const [fileName, setFileName] = useState('');
  const [dragging, setDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!job) return <Navigate to="/careers" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Hook this up to your ATS / careers endpoint (e.g. POST /api/applications).
    setSubmitted(true);
  };

  const requirements = [
    `2+ years of relevant experience in ${job.department.toLowerCase()}.`,
    'Comfortable owning client-facing communication end to end.',
    'Based in or willing to relocate to Mumbai.',
  ];

  const heroMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <div className="jd-page">
      {/* ================= hero ================= */}
      <header className="jd-hero" onMouseMove={heroMove}>
        <span className="jd-glow g1" aria-hidden="true" />
        <span className="jd-glow g2" aria-hidden="true" />
        <div className="container-pl jd-hero-inner">
          {/* <Link to="/careers" className="jd-back">
            <i className="bi bi-arrow-left"></i> All roles
          </Link> */}
          <span className="jd-pill">{job.department}</span>
          <h1 className="jd-title">{job.title}</h1>
          <div className="jd-chips">
            {job.location && (
              <span className="jd-chip"><i className="bi bi-geo-alt"></i>{job.location}</span>
            )}
            {job.type && <span className="jd-chip"><i className="bi bi-clock"></i>{job.type}</span>}
          </div>
        </div>
      </header>

      {/* ================= role + application ================= */}
      <section className="jd-section">
        <div className="container-pl">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="jd-pill">About the role</span>
              <p className="jd-text">{job.description}</p>

              <h2 className="jd-h2">What we look for</h2>
              <ul className="jd-list">
                {requirements.map((r) => (
                  <li key={r}>
                    <span className="jd-tick"><i className="bi bi-check-lg"></i></span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-5">
              <div className="jd-card">
                {submitted ? (
                  <div className="jd-done">
                    <span className="jd-done-icon"><i className="bi bi-check-lg"></i></span>
                    <h3 className="jd-card-title">Application received</h3>
                    <p className="jd-text mb-0">
                      Thanks for applying to {job.title}. Our talent team will be in touch if
                      there's a fit.
                    </p>
                  </div>
                ) : (
                  <form className="form-pl jd-form" onSubmit={handleSubmit}>
                    <h3 className="jd-card-title">Apply for this role</h3>

                    <div className="jd-field">
                      <label htmlFor="jd-name">Full name *</label>
                      <input id="jd-name" required className="form-control" type="text" />
                    </div>
                    <div className="jd-field">
                      <label htmlFor="jd-email">Email *</label>
                      <input id="jd-email" required className="form-control" type="email" />
                    </div>
                    <div className="jd-field">
                      <label htmlFor="jd-phone">Phone *</label>
                      <input id="jd-phone" required className="form-control" type="tel" />
                    </div>
                    <div className="jd-field">
                      <label htmlFor="jd-exp">Years of experience</label>
                      <input id="jd-exp" className="form-control" type="text" placeholder="e.g. 3 years" />
                    </div>

                    <div className="jd-field">
                      <span className="jd-label">Resume *</span>
                      <label
                        className={`jd-drop${dragging ? ' is-drag' : ''}${fileName ? ' has-file' : ''}`}
                        onDragEnter={() => setDragging(true)}
                        onDragLeave={() => setDragging(false)}
                        onDrop={() => setDragging(false)}
                      >
                        <input
                          type="file"
                          required
                          className="jd-file"
                          onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                        />
                        <span className="jd-drop-icon">
                          <i className={`bi ${fileName ? 'bi-file-earmark-check' : 'bi-cloud-arrow-up'}`}></i>
                        </span>
                        <span className="jd-drop-text">{fileName || 'Upload PDF or DOC (max 10MB)'}</span>
                        <span className="jd-drop-hint">{fileName ? 'Click to change the file' : 'Click or drag a file here'}</span>
                      </label>
                    </div>

                    <button type="submit" className="jd-btn">
                      Submit application
                      <span className="jd-btn-icon"><i className="bi bi-arrow-up-right"></i></span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}