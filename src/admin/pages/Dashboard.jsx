import { useOutletContext } from 'react-router-dom';
import PageTable from '../PageTable';
import { score } from '../seo';

export default function Dashboard() {
  const { pages, error, loading } = useOutletContext();

  const total = pages.length;
  const ready = pages.filter((p) => score(p) >= 80).length;
  const missing = pages.filter((p) => !p.metaTitle || !p.metaDescription).length;
  const avg = total ? Math.round(pages.reduce((a, p) => a + score(p), 0) / total) : 0;
  const worst = [...pages].sort((a, b) => score(a) - score(b)).slice(0, 8);

  return (
    <>
      <h1>Welcome 👋</h1>
      <p className="ad-sub">Edit page content, meta tags and SEO for every page of the website.</p>

      {error && <p className="ad-error">Problem: {error}</p>}
      {!loading && !error && total === 0 && (
        <p className="ad-muted">No pages found. Run <code>node seedPages.js</code> in the backend folder.</p>
      )}

      <div className="ad-stats">
        <div className="ad-card ad-stat"><b>{total}</b><span>Total pages</span></div>
        <div className="ad-card ad-stat"><b>{ready}</b><span>SEO-ready pages</span></div>
        <div className="ad-card ad-stat"><b>{missing}</b><span>Missing meta tags</span></div>
        <div className="ad-card ad-stat"><b>{avg}%</b><span>Average SEO score</span></div>
      </div>

      <div className="ad-card">
        <h3>Pages that need attention first</h3>
        <PageTable pages={worst} />
      </div>
    </>
  );
}
