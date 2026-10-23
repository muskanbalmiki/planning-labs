const offices = [
  // Existing
  { city: 'India', lat: 21, lon: 78 },
  { city: 'UAE', lat: 24.3, lon: 54.4 },
  { city: 'Canada', lat: 56, lon: -106 },
  { city: 'USA', lat: 39.8, lon: -98.6 },
  { city: 'Africa', lat: 2, lon: 21 },  
];

// the map image shows latitude 84 to -58
const TOP = 84;
const BOTTOM = -58;
const toX = (lon) => ((lon + 180) / 360) * 100;
const toY = (lat) => ((TOP - lat) / (TOP - BOTTOM)) * 100;

export default function OfficeMap() {
  return (
    <div className="pl-offices">
      <h6>Our offices across the world</h6>

      <div className="pl-worldmap">
        <img src="/images/world-map.svg" alt="" className="pl-worldmap-img" />

        {offices.map((o) => (
          <span
            key={o.city}
            className="pl-dot-label"
            style={{
              left: `${toX(o.lon)}%`,
              top: `${toY(o.lat)}%`,
              // optional manual nudge (in px) to avoid overlapping labels
              transform: o.dx || o.dy ? `translate(${o.dx || 0}px, ${o.dy || 0}px)` : undefined,
            }}
          >
            {o.city}
          </span>
        ))}
      </div>
    </div>
  );
}