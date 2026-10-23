import { useEffect, useState } from 'react';
import { api } from '../adminApi';

const STATUSES = ['new', 'contacted', 'closed'];
const TABS = ['all', ...STATUSES];

const fmt = (d) =>
  new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export default function Enquiries() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [newCount, setNewCount] = useState(0);
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        if (status !== 'all') params.set('status', status);
        if (q.trim()) params.set('q', q.trim());
        const d = await api(`/api/admin/enquiries?${params.toString()}`);
        setItems(d.items || []);
        setTotal(d.total || 0);
        setNewCount(d.newCount || 0);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }, 250); // small delay while typing in search
    return () => clearTimeout(t);
  }, [status, q]);

  const changeStatus = async (id, s) => {
    try {
      const updated = await api(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: s }),
      });
      setItems((list) => list.map((i) => (i._id === id ? updated : i)));
      setOpen((o) => (o && o._id === id ? updated : o));
      if (s !== 'new') setNewCount((n) => Math.max(0, n - (items.find((i) => i._id === id)?.status === 'new' ? 1 : 0)));
    } catch (e) {
      setError(e.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await api(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
      setItems((list) => list.filter((i) => i._id !== id));
      setTotal((t) => t - 1);
      setOpen(null);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      <h1>Enquiries</h1>
      <p className="ad-muted">
        Messages sent from the website forms. {newCount} new · {total} shown.
      </p>

      <div className="ad-toolbar">
        <input
          className="ad-search"
          placeholder="Search name, email, company, message..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="ad-chips">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              className={`ad-chip${status === t ? ' on' : ''}`}
              onClick={() => setStatus(t)}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="ad-muted" style={{ color: '#ff7a8a' }}>{error}</p>}

      <div className="ad-wrap">
        <table className="ad-table">
          <thead>
            <tr>
              <th>Name</th><th>Company</th><th>Service</th>
              <th>Email</th><th>Received</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan="6">Loading...</td></tr>}
            {!loading && items.length === 0 && <tr><td colSpan="6">No enquiries yet.</td></tr>}
            {items.map((i) => (
              <tr key={i._id} className="ad-click" onClick={() => setOpen(i)}>
                <td>{i.name}</td>
                <td>{i.company || '-'}</td>
                <td>{i.service || '-'}</td>
                <td>{i.email}</td>
                <td>{fmt(i.createdAt)}</td>
                <td><span className={`ad-pill st-${i.status}`}>{i.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="ad-drawer-bg" onClick={() => setOpen(null)}>
          <aside className="ad-drawer" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="ad-drawer-x" onClick={() => setOpen(null)}>×</button>
            <h2>{open.name}</h2>
            <p className="ad-muted">{open.company || 'No company'} · {fmt(open.createdAt)}</p>

            <dl className="ad-detail">
              <dt>Email</dt><dd><a href={`mailto:${open.email}`}>{open.email}</a></dd>
              <dt>Phone</dt><dd><a href={`tel:${open.phone}`}>{open.phone}</a></dd>
              <dt>Service</dt><dd>{open.service || '-'}</dd>
              <dt>Source</dt><dd>{open.source}</dd>
              <dt>Message</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{open.message}</dd>
            </dl>

            <label className="ad-muted">Status</label>
            <select value={open.status} onChange={(e) => changeStatus(open._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            <div className="ad-drawer-actions">
              <a className="ad-chip on" href={`mailto:${open.email}`}>Reply by email</a>
              <button type="button" className="ad-chip" onClick={() => remove(open._id)}>Delete</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
