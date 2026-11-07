import { Link } from 'react-router-dom';

// `data` comes from the admin (Home page, "Contact call to action" section). Empty = the original text.
export default function ContactCTA({ data }) {
  const d = data || {};
  const eyebrow = d.eyebrow || "Let's talk";
  const heading = d.heading || "Have a Project in Mind? Let's Make It Happen.";
  const text =
    d.text ||
    "Planning an event, exhibition, brand activation or digital marketing campaign? Share your requirements with us, and let's explore how Planning Labs can bring your ideas to life.";
  const button = d.buttonLabel || 'Send Your Brief';
  const link = d.buttonLink || '/contact';
  const phone = d.phone || '+91 9967253567';
  const tel = `tel:${phone.replace(/[^\d+]/g, '')}`;

  return (
    <section className="section contact-section">
      <div className="container-pl">
        <div className="ct-card">
          <span className="ct-rings" aria-hidden="true"></span>

          <span className="ct-pill">{eyebrow}</span>

          <h2 className="ct-title">{heading}</h2>

          <p className="ct-text">{text}</p>

          <div className="ct-actions">
            <Link to={link} className="ct-btn">
              {button}
              <span className="ct-btn-icon">
                <i className="bi bi-arrow-up-right"></i>
              </span>
            </Link>

            <a href={tel} className="ct-phone">
              <i className="bi bi-telephone"></i> {phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}