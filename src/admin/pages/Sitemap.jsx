import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { API, SITE } from '../adminApi';

export default function Sitemap() {
  const { pages } = useOutletContext();
  const [copied, setCopied] = useState('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .filter((p) => p.indexable !== false)
    .map((p) => `  <url><loc>${SITE}${p.slug}</loc></url>`)
    .join('\n')}\n</urlset>`;

  const robots = `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml`;

  const copy = async (text, key) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 1800); }
    catch { /* ignore */ }
  };

  return (
    <>
      <h1>Sitemap &amp; robots</h1>
      <p className="ad-sub">Built from your pages. Pages set to “hide from Google” are left out.</p>

      <div className="ad-card">
        <h3>sitemap.xml</h3>
        <p className="ad-muted">
          Live from the backend: <a className="ad-url" href={`${API}/sitemap.xml`} target="_blank" rel="noreferrer">{API}/sitemap.xml</a>
        </p>
        <pre className="ad-pre">{xml}</pre>
        <button type="button" className="ad-btn" onClick={() => copy(xml, 'xml')}>{copied === 'xml' ? 'Copied ✓' : 'Copy sitemap.xml'}</button>
      </div>

      <div className="ad-card">
        <h3>robots.txt</h3>
        <pre className="ad-pre">{robots}</pre>
        <button type="button" className="ad-btn" onClick={() => copy(robots, 'robots')}>{copied === 'robots' ? 'Copied ✓' : 'Copy robots.txt'}</button>
      </div>
    </>
  );
}
