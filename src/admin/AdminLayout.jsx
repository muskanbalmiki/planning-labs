import { useEffect, useMemo, useState } from 'react';
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { isAdmin, logoutAdmin, getRole } from './adminAuth';
import { api } from './adminApi';
import { isChild, score, tone } from './seo';
import { PAGE_SEEDS, PAGE_INFO } from './Pageseeds'; // keep the spelling of your real file name
import './admin.css';

/* ---------- sidebar menu (edit here to add/remove links) ----------
   roles: omit = admin + editor, ['admin'] = admin only            */
const NAV = [
  {
    group: 'Manage',
    items: [
      { to: '/admin', label: '📊 Dashboard', end: true },
      { to: '/admin/pages', label: '📄 All pages', end: true },
      { to: '/admin/blogs', label: '📝 Blogs' },
      { to: '/admin/case-studies', label: '📁 Case studies' },
      { to: '/admin/media', label: '🖼 Media library' },
      { to: '/admin/enquiries', label: '✉️ Enquiries' },
    ],
  },
  {
    group: 'Website',
    items: [
      { to: '/admin/settings/branding', label: '🎨 Logo & header', roles: ['admin'] },
      { to: '/admin/settings/menus', label: '🧭 Menus', roles: ['admin'] },
      { to: '/admin/settings/footer', label: '🦶 Footer', roles: ['admin'] },
      { to: '/admin/settings/contact', label: '📞 Contact & social' },
      { to: '/admin/sitemap', label: '🗺 Sitemap & robots', roles: ['admin'] },
    ],
  },
  {
    group: 'Access',
    roles: ['admin'],
    items: [{ to: '/admin/users', label: '👥 Users & roles' }],
  },
];

/* use inside <Route element={...}> to block editors from admin-only screens */
export function RequireAdmin({ children }) {
  return getRole() === 'admin' ? children : <Navigate to="/admin" replace />;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export default function AdminLayout() {
  const nav = useNavigate();
  const role = getRole(); // 'admin' | 'editor'
  const [pages, setPages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState('');
  const [bulkMsg, setBulkMsg] = useState('');

  // keep the admin out of Google
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex,nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  // load every page; screens can call reload() after create / delete / publish
  const load = () => {
    setLoading(true);
    return api('/api/pages')
      .then((d) => setPages(Array.isArray(d) ? d : []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    if (isAdmin()) load();
  }, []);

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? pages.filter((p) => p.name?.toLowerCase().includes(t)) : pages;
  }, [pages, q]);

  if (!isAdmin()) return <Navigate to="/admin/login" replace />;

  const out = () => {
    logoutAdmin();
    nav('/admin/login', { replace: true });
  };
  const close = () => setMenu(false);
  const can = (roles) => !roles || roles.includes(role);

  /* One click: put the starter content into every page that has none yet, and create the
     case study pages that do not exist yet. Pages that already have sections are never touched. */
  const fillAll = async () => {
    const fill = pages.filter((p) => (!p.sections || p.sections.length === 0) && PAGE_SEEDS[p.slug]);
    const create = Object.keys(PAGE_INFO).filter((slug) => !pages.some((p) => p.slug === slug));
    const total = fill.length + create.length;
    if (!total) {
      setBulkMsg('Nothing to do. Every page with starter content already has sections.');
      return;
    }
    if (!window.confirm(`Fill ${fill.length} empty pages and create ${create.length} new pages?`)) return;

    const withIds = (slug) => PAGE_SEEDS[slug].map((s) => ({ id: uid(), hidden: false, ...s }));
    let done = 0;
    try {
      for (const p of fill) {
        setBulkMsg(`Filling ${p.name}… (${done + 1} of ${total})`);
        await api(`/api/pages/${p._id}`, { method: 'PUT', body: JSON.stringify({ sections: withIds(p.slug) }) });
        done += 1;
      }
      for (const slug of create) {
        setBulkMsg(`Creating ${PAGE_INFO[slug].name}… (${done + 1} of ${total})`);
        await api('/api/pages', {
          method: 'POST',
          body: JSON.stringify({ name: PAGE_INFO[slug].name, slug, status: 'published', sections: withIds(slug) }),
        });
        done += 1;
      }
    } catch (e) {
      setBulkMsg(`Stopped: ${e.message}. ${done} of ${total} done.`);
      await load();
      return;
    }
    await load();
    setBulkMsg(`Done. ${done} pages are ready to edit.`);
  };

  return (
    <div className="ad-shell">
      <aside className={`ad-side${menu ? ' open' : ''}`}>
        <div className="ad-logo">Planning Labs <small>Admin</small></div>

        {NAV.filter((g) => can(g.roles)).map((g) => (
          <div key={g.group}>
            <h6>{g.group}</h6>
            {g.items.filter((i) => can(i.roles)).map((i) => (
              <NavLink key={i.to} to={i.to} end={i.end} onClick={close}>
                {i.label}
              </NavLink>
            ))}
          </div>
        ))}

        <h6>Pages</h6>
        <NavLink to="/admin/pages/new" onClick={close} className="ad-new">＋ New page</NavLink>
        <input
          className="ad-side-search"
          type="search"
          placeholder="Search pages…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {loading && <span className="ad-muted ad-side-note">Loading…</span>}
        {shown.map((p) => (
          <NavLink
            key={p._id}
            to={`/admin/pages/${p._id}`}
            onClick={close}
            className={isChild(p) ? 'sub' : ''}
          >
            <i className={`ad-dot ${tone(score(p))}`} />
            {p.name}
            {p.status === 'draft' && <em className="ad-badge">Draft</em>}
          </NavLink>
        ))}

        <h6>Account</h6>
        <a href="/" target="_blank" rel="noopener noreferrer">↗ View website</a>
        <button type="button" onClick={out}>⎋ Sign out</button>
      </aside>

      {menu && <div className="ad-overlay" onClick={close} />}

      <div className="ad-main">
        <header className="ad-top">
          <button type="button" className="ad-burger" aria-label="Menu" onClick={() => setMenu(!menu)}>☰</button>
          <span className="ad-muted">
            Signed in as {role || 'admin'}
          </span>
          {role === 'admin' && (
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
              {bulkMsg && <span className="ad-msg">{bulkMsg}</span>}
              <button type="button" className="ad-ghost" onClick={fillAll}>
                Fill empty pages with current content
              </button>
            </span>
          )}
        </header>
        <main className="ad-body">
          <Outlet context={{ pages, setPages, reload: load, error, loading, role }} />
        </main>
      </div>
    </div>
  );
}