import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const SITE = import.meta.env.VITE_SITE_URL || 'http://localhost:5173';

export default function SEO() {
  const { pathname } = useLocation();
  const [m, setM] = useState(null);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    fetch(`${API}/api/pages/meta?slug=${encodeURIComponent(pathname)}`)
      .then(r => (r.ok ? r.json() : null)).then(setM).catch(() => setM(null));
  }, [pathname]);

  const title = m?.metaTitle || 'Planning Labs | Experiential & Digital Marketing Agency';
  const desc = m?.metaDescription || '';
  const noindex = pathname.startsWith('/admin') || m?.indexable === false;

  return (
    <Helmet>
      <title>{title}</title>
      {desc && <meta name="description" content={desc} />}
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      <link rel="canonical" href={`${SITE}${pathname}`} />
      <meta property="og:title" content={title} />
      {desc && <meta property="og:description" content={desc} />}
      {m?.ogImage && <meta property="og:image" content={m.ogImage} />}
    </Helmet>
  );
}