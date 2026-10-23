import { useEffect, useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { api, SITE } from '../adminApi';
import { checks, len, score, tone, words } from '../seo';

export default function PageEditor() {
  const { id } = useParams();
  const { pages, setPages, loading } = useOutletContext();
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState('');

  // load the chosen page into the form
  useEffect(() => {
    const p = pages.find((x) => x._id === id);
    setForm(p ? { ...p } : null);
  }, [id, pages.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <p className="ad-muted">Loading…</p>;
  if (!form) return <p className="ad-muted">Page not found. <Link to="/admin/pages">Back to all pages</Link></p>;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 2500); };

  const save = async () => {
    try {
      const saved = await api(`/api/pages/${form._id}`, { method: 'PUT', body: JSON.stringify(form) });
      setPages((list) => list.map((x) => (x._id === saved._id ? saved : x)));
      setForm(saved);
      flash('Saved ✓');
    } catch (e) {
      flash('Could not save: ' + e.message);
    }
  };

  const copyTags = async () => {
    const tags = [
      `<title>${form.metaTitle || form.name}</title>`,
      `<meta name="description" content="${form.metaDescription || ''}">`,
      `<meta name="robots" content="${form.indexable === false ? 'noindex,nofollow' : 'index,follow'}">`,
      `<meta property="og:title" content="${form.metaTitle || form.name}">`,
      `<meta property="og:description" content="${form.metaDescription || ''}">`,
      `<meta property="og:image" content="${form.ogImage || ''}">`,
      `<link rel="canonical" href="${SITE}${form.slug}">`,
    ].join('\n');
    try { await navigator.clipboard.writeText(tags); flash('Meta tags copied ✓'); }
    catch { flash('Could not copy'); }
  };

  const s = score(form);
  const host = SITE.replace(/^https?:\/\//, '');
  const okT = len(form.metaTitle) >= 30 && len(form.metaTitle) <= 60;
  const okD = len(form.metaDescription) >= 120 && len(form.metaDescription) <= 160;

  return (
    <>
      <h1>{form.name}</h1>
      <p className="ad-sub">
        Live address: <a className="ad-url" href={`${SITE}${form.slug}`} target="_blank" rel="noreferrer">{SITE}{form.slug}</a>
      </p>

      <div className="ad-two">
        <div className="ad-card">
          <h3>Page content</h3>
          <label>Page heading (H1)</label>
          <input value={form.h1 || ''} onChange={(e) => set('h1', e.target.value)} />

          <label>URL slug</label>
          <input value={form.slug || ''} readOnly />
          <div className="ad-hint">The slug is locked. Changing it after launch breaks old links.</div>

          <label>Main content <span>{words(form.body)} words</span></label>
          <textarea rows="8" value={form.body || ''} onChange={(e) => set('body', e.target.value)} />

          <label>Page visible on Google?</label>
          <select value={form.indexable === false ? '0' : '1'} onChange={(e) => set('indexable', e.target.value === '1')}>
            <option value="1">Yes – index this page</option>
            <option value="0">No – hide from Google</option>
          </select>

          <hr />
          <h3>Meta tags &amp; SEO</h3>
          <label>Meta title <span className={okT ? 'ok' : ''}>{len(form.metaTitle)}/60</span></label>
          <input value={form.metaTitle || ''} onChange={(e) => set('metaTitle', e.target.value)} />
          <div className="ad-hint">Shown as the blue link on Google. Ideal 30–60 characters.</div>

          <label>Meta description <span className={okD ? 'ok' : ''}>{len(form.metaDescription)}/160</span></label>
          <textarea rows="3" value={form.metaDescription || ''} onChange={(e) => set('metaDescription', e.target.value)} />
          <div className="ad-hint">The grey text under the link. Ideal 120–160 characters.</div>

          <label>Focus keyword</label>
          <input value={form.keywords || ''} onChange={(e) => set('keywords', e.target.value)} placeholder="e.g. event management company mumbai" />

          <label>Share image URL (OG image)</label>
          <input value={form.ogImage || ''} onChange={(e) => set('ogImage', e.target.value)} placeholder="Image shown on WhatsApp / LinkedIn shares" />

          <div className="ad-actions">
            <button type="button" className="ad-btn" onClick={save}>Save page</button>
            <button type="button" className="ad-ghost" onClick={copyTags}>Copy meta tags</button>
            <a className="ad-ghost" href={`${SITE}${form.slug}`} target="_blank" rel="noreferrer">Open page ↗</a>
            <span className="ad-msg">{msg}</span>
          </div>
        </div>

        <div>
          <div className="ad-card">
            <h3>Google preview</h3>
            <div className="ad-serp">
              <div className="u">{host} › {form.slug.replace(/^\//, '').split('/').join(' › ')}</div>
              <div className="t">{(form.metaTitle || `${form.name} | Planning Labs`).slice(0, 60)}</div>
              <div className="d">{(form.metaDescription || 'No meta description yet – Google will pick random text from the page.').slice(0, 160)}</div>
            </div>
          </div>

          <div className="ad-card">
            <h3>SEO score</h3>
            <div className={`ad-score ${tone(s)}`}>{s}%</div>
            <div className="ad-bar"><div className={tone(s)} style={{ width: `${s}%` }} /></div>
            <ul className="ad-checks">
              {checks(form).map(([ok, label]) => <li key={label}>{ok ? '✅' : '⬜'} {label}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
