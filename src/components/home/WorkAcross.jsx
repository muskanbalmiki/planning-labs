const places = [
  { city: 'Mumbai', country: 'India' },
  { city: 'Dubai', country: 'UAE' },
  { city: 'Calgary', country: 'Canada' },
  { city: 'Jeddah', country: 'Saudi Arabia' },
];

export default function WorkAcross() {
  // the list is shown twice so the loop has no gap
  const group = (
    <div className="wa-group">
      {places.map((p) => (
        <span key={p.city} className="wa-item">
          <b />
          <strong>{p.city}</strong>
          <em>{p.country}</em>
        </span>
      ))}
    </div>
  );

  return (
    <section className="wa-section" aria-label="Our offices">
      <div className="container-pl wa-inner">
        <span className="wa-label">Our offices</span>
        <div className="wa-marquee">
          <div className="wa-track">
            {group}
            {group}
            {group}
            {group}
          </div>
        </div>
      </div>
    </section>
  );
}