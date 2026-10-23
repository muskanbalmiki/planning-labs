import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import PageTable from '../PageTable';
import { score } from '../seo';

export default function AllPages() {
  const { pages, error } = useOutletContext();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');

  const shown = pages.filter((p) => {
    const hit = `${p.name} ${p.slug}`.toLowerCase().includes(q.toLowerCase());
    const s = score(p);
    return hit && (filter === 'all' || (filter === 'todo' && s < 80) || (filter === 'done' && s >= 80));
  });

  return (
    <>
      <h1>All pages</h1>
      <p className="ad-sub">Your full sitemap. Click a page to edit its content and SEO.</p>
      {error && <p className="ad-error">Problem: {error}</p>}

      <div className="ad-toolbar">
        <input placeholder="Search pages…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="ad-chips">
          {[['all', 'All'], ['todo', 'Needs work'], ['done', 'Ready']].map(([k, l]) => (
            <button key={k} type="button" className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="ad-card"><PageTable pages={shown} /></div>
    </>
  );
}
