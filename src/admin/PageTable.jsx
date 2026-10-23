import { Link } from 'react-router-dom';
import { SITE } from './adminApi';
import { isChild, score, tone } from './seo';

export default function PageTable({ pages }) {
  if (!pages.length) return <p className="ad-muted">No pages to show.</p>;
  return (
    <div className="ad-wrap">
      <table className="ad-table">
        <thead>
          <tr><th>Page</th><th>URL</th><th>Meta</th><th>SEO</th></tr>
        </thead>
        <tbody>
          {pages.map((p) => (
            <tr key={p._id}>
              <td><Link to={`/admin/pages/${p._id}`}>{isChild(p) ? '↳ ' : ''}{p.name}</Link></td>
              <td className="ad-url">{SITE}{p.slug}</td>
              <td>
                {p.metaTitle && p.metaDescription
                  ? <span className="ad-pill good">Done</span>
                  : <span className="ad-pill low">Missing</span>}
              </td>
              <td><span className={`ad-pill ${tone(score(p))}`}>{score(p)}%</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
