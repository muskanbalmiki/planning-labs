import { useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { isAdmin, logoutAdmin } from './adminAuth';
import { api } from './adminApi';
import { isChild, score, tone } from './seo';
import './admin.css';

export default function AdminLayout() {
  const nav = useNavigate();
  const [pages, setPages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState(false);

  // keep the admin out of Google
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex,nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  // load every page once; all admin screens share this list
  useEffect(() => {
    if (!isAdmin()) return;
    api('/api/pages')
      .then((d) => setPages(Array.isArray(d) ? d : []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (!isAdmin()) return <Navigate to="/admin/login" replace />;

  const out = () => {
    logoutAdmin();
    nav('/admin/login', { replace: true });
  };
  const close = () => setMenu(false);

  return (
    <div className="ad-shell">
      <aside className={`ad-side${menu ? ' open' : ''}`}>
        <div className="ad-logo">Planning Labs <small>Admin</small></div>

        <h6>Manage</h6>
        <NavLink to="/admin" end onClick={close}>📊 Dashboard</NavLink>
        <NavLink to="/admin/pages" end onClick={close}>📄 All pages</NavLink>
        <NavLink to="/admin/media" onClick={close}>🖼 Media library</NavLink>
        <NavLink to="/admin/enquiries" onClick={close}>✉️ Enquiries</NavLink>   {/* NEW */}
        <NavLink to="/admin/sitemap" onClick={close}>🗺 Sitemap &amp; robots</NavLink>

        <h6>Pages</h6>
        {pages.map((p) => (
          <NavLink key={p._id} to={`/admin/pages/${p._id}`} onClick={close} className={isChild(p) ? 'sub' : ''}>
            <i className={`ad-dot ${tone(score(p))}`} />{p.name}
          </NavLink>
        ))}

        <h6>Account</h6>
        <a href="/" target="_blank" rel="noopener noreferrer">↗ View website</a>
        <button type="button" onClick={out}>⎋ Sign out</button>
      </aside>

      <div className="ad-main">
        <header className="ad-top">
          <button type="button" className="ad-burger" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
          <span className="ad-muted">Signed in as admin</span>
        </header>
        <main className="ad-body">
          <Outlet context={{ pages, setPages, error, loading }} />
        </main>
      </div>
    </div>
  );
}
