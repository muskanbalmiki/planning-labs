import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../adminApi';
import { blogs as local } from '../../data/blogs';

const fmt = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');

export default function Blogs() {
  const [list, setList] = useState(null);
  const [msg, setMsg] = useState('');
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 3000); };

  const load = () =>
    api('/api/blogs/admin/list')
      .then((d) => setList(Array.isArray(d) ? d : []))
      .catch((e) => { setList([]); flash(e.message); });
  useEffect(() => { load(); }, []);

  const importOld = async () => {
    try {
      const r = await api('/api/blogs/admin/import', { method: 'POST', body: JSON.stringify({ items: local }) });
      flash(`Imported ${r.added} article(s), skipped ${r.skipped}`);
      load();
    } catch (e) { flash('Could not import: ' + e.message); }
  };

  const move = async (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    setList(next);
    try {
      await api('/api/blogs/admin/reorder', { method: 'PUT', body: JSON.stringify({ ids: next.map((b) => b._id) }) });
    } catch (e) { flash('Could not save the order: ' + e.message); load(); }
  };

  const remove = async (b) => {
    if (!window.confirm(`Delete "${b.title}"? This cannot be undone.`)) return;
    try { await api(`/api/blogs/admin/${b._id}`, { method: 'DELETE' }); load(); }
    catch (e) { flash('Could not delete: ' + e.message); }
  };

  if (!list) return <p className="ad-muted">Loading…</p>;

  return (
    <>
      <div className="ad-bl-head">
        <div>
          <h1>Blogs</h1>
          <p className="ad-sub">Articles shown on Insights and the home page. Use ↑ ↓ to set the order; pinned articles always come first.</p>
        </div>
        <div className="ad-actions" style={{ margin: 0 }}>
          <Link className="ad-btn" to="/admin/blogs/new">＋ New article</Link>
        </div>
      </div>
      {msg && <p className="ad-msg">{msg}</p>}

      {list.length === 0 ? (
        <div className="ad-card">
          <h3>No articles in the database yet</h3>
          <p className="ad-muted">The website is still showing the articles from your code. Copy them in once so you can edit them here.</p>
          <button type="button" className="ad-btn" onClick={importOld}>Import existing {local.length} articles</button>
        </div>
      ) : (
        <div className="ad-card" style={{ padding: 0 }}>
          {list.map((b, i) => (
            <div className="ad-bl-row" key={b._id}>
              <div>
                <div className="ad-bl-title">{b.title}</div>
                <div className="ad-bl-meta">
                  <span className={`ad-st ${b.status === 'published' ? 'pub' : 'draft'}`}>{b.status === 'published' ? 'Published' : 'Draft'}</span>
                  {b.featured && <span className="ad-st pin">Pinned</span>}
                  {' '}{b.category} · {fmt(b.date)} · /insights/{b.slug}
                </div>
              </div>
              <div className="ad-bl-tools">
                <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)} title="Move up">↑</button>
                <button type="button" className="ad-mini" disabled={i === list.length - 1} onClick={() => move(i, 1)} title="Move down">↓</button>
                <Link className="ad-mini" to={`/admin/blogs/${b._id}`}>Edit</Link>
                <button type="button" className="ad-mini del" onClick={() => remove(b)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}