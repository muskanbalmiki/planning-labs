import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, SITE } from '../adminApi';

const uid = () => Math.random().toString(36).slice(2, 10);
const slugify = (t) =>
  String(t || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const dateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const len = (s) => (s || '').length;

const toBlock = (b = {}) => ({
  _k: uid(),
  heading: b.heading || '',
  text: b.text || '',
  listText: (b.list || []).join('\n'),
  image: b.image || '',
  imageAlt: b.imageAlt || '',
  video: b.video || '',
});

const EMPTY = {
  title: '', slug: '', category: 'Experiential', excerpt: '', cover: '', coverAlt: '',
  date: dateInput(new Date()), readTime: '', status: 'draft', featured: false, sortOrder: 0,
  seoTitle: '', metaDescription: '', keywords: '', ogImage: '', indexable: true, content: [],
};
const fromServer = (b) => ({ ...EMPTY, ...b, date: dateInput(b.date), content: (b.content || []).map(toBlock) });

export default function BlogEditor() {
  const { id } = useParams();
  const isNew = !id;
  const nav = useNavigate();
  const [form, setForm] = useState(isNew ? EMPTY : null);
  const [msg, setMsg] = useState('');
  const [openK, setOpenK] = useState('');
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 3000); };

  useEffect(() => {
    if (isNew) { setForm(EMPTY); return; }
    api(`/api/blogs/admin/${id}`).then((b) => setForm(fromServer(b))).catch((e) => flash(e.message));
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!form) return <p className="ad-muted">Loading… {msg}</p>;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const blocks = (fn) => setForm((f) => ({ ...f, content: fn([...f.content]) }));
  const setBlock = (i, k, v) => blocks((l) => { l[i] = { ...l[i], [k]: v }; return l; });
  const addBlock = () => { const b = toBlock(); blocks((l) => [...l, b]); setOpenK(b._k); };
  const move = (i, d) => blocks((l) => { const j = i + d; if (j < 0 || j >= l.length) return l; [l[i], l[j]] = [l[j], l[i]]; return l; });
  const removeBlock = (i) => { if (window.confirm('Remove this block?')) blocks((l) => { l.splice(i, 1); return l; }); };

  const save = async (status) => {
    if (!form.title.trim()) return flash('Add a title first');
    const body = {
      ...form,
      status: status || form.status,
      slug: form.slug || slugify(form.title),
      content: form.content.map(({ _k, listText, ...b }) => ({
        ...b,
        list: listText.split('\n').map((x) => x.trim()).filter(Boolean),
      })),
    };
    try {
      const saved = isNew
        ? await api('/api/blogs/admin', { method: 'POST', body: JSON.stringify(body) })
        : await api(`/api/blogs/admin/${id}`, { method: 'PUT', body: JSON.stringify(body) });
      setForm(fromServer(saved));
      flash(saved.status === 'published' ? 'Published ✓' : 'Saved as draft ✓');
      if (isNew) nav(`/admin/blogs/${saved._id}`, { replace: true });
    } catch (e) { flash('Could not save: ' + e.message); }
  };

  const isGradient = /gradient\(/.test(form.cover);
  const okT = len(form.seoTitle) >= 30 && len(form.seoTitle) <= 60;
  const okD = len(form.metaDescription) >= 120 && len(form.metaDescription) <= 160;
  const host = (SITE || '').replace(/^https?:\/\//, '');
  const slugShown = form.slug || slugify(form.title);

  return (
    <>
      <p><Link to="/admin/blogs" className="ad-muted">← All articles</Link></p>
      <h1>{isNew ? 'New article' : form.title || 'Article'}</h1>
      {form.status === 'published' && (
        <p className="ad-sub">Live: <a className="ad-url" href={`${SITE}/insights/${form.slug}`} target="_blank" rel="noreferrer">{SITE}/insights/{form.slug}</a></p>
      )}

      <div className="ad-two">
        <div>
          <div className="ad-card">
            <h3>Article details</h3>
            <label>Title</label>
            <input value={form.title} onChange={(e) => set('title', e.target.value)} />

            <label>URL slug</label>
            <input value={form.slug} placeholder={slugify(form.title)} onChange={(e) => set('slug', slugify(e.target.value))} />
            <div className="ad-hint">Leave empty to create it from the title. Changing it after publishing breaks old links.</div>

            <div className="ad-grid2">
              <div>
                <label>Category</label>
                <input list="blog-cats" value={form.category} onChange={(e) => set('category', e.target.value)} />
                <datalist id="blog-cats"><option value="Experiential" /><option value="Digital" /></datalist>
              </div>
              <div>
                <label>Read time</label>
                <input value={form.readTime} placeholder="e.g. 6 min read" onChange={(e) => set('readTime', e.target.value)} />
              </div>
              <div>
                <label>Publishing date</label>
                <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
              </div>
              <div>
                <label>Ranking order</label>
                <input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} />
              </div>
            </div>
            <div className="ad-hint">A future date schedules the article. Ranking: a lower number is shown earlier (0 = at the top).</div>

            <label className="ad-check">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
              Pin to the top (shown as the big article)
            </label>

            <label>Short summary (shown on cards)</label>
            <textarea rows="3" value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} />

            <label>Cover image URL</label>
            <input value={form.cover} placeholder="https://… or /uploads/…" onChange={(e) => set('cover', e.target.value)} />
            <div className="ad-hint">Upload the image in Media library, copy its link and paste it here.</div>
            {form.cover && (isGradient
              ? <div className="ad-cover-prev" style={{ backgroundImage: form.cover }} />
              : <img className="ad-thumb" src={form.cover} alt="" />)}
            <label>Cover image alt text</label>
            <input value={form.coverAlt} onChange={(e) => set('coverAlt', e.target.value)} />
          </div>

          <div className="ad-card">
            <h3>Article content</h3>
            <div className="ad-hint" style={{ marginBottom: 10 }}>Each block can have a heading, text, bullet points, an image and a video. Blocks appear in this order.</div>

            {form.content.length === 0 && <div className="ad-sec-empty">No content yet. Add the first block below.</div>}

            {form.content.map((b, i) => {
              const open = openK === b._k;
              return (
                <div key={b._k} className="ad-sec">
                  <div className="ad-sec-head">
                    <button type="button" className="ad-sec-title" onClick={() => setOpenK(open ? '' : b._k)}>
                      <span className="ad-sec-no">{i + 1}</span>
                      <span>{b.heading || (b.text ? b.text.slice(0, 50) : 'Empty block')}</span>
                    </button>
                    <div className="ad-sec-tools">
                      <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                      <button type="button" className="ad-mini" disabled={i === form.content.length - 1} onClick={() => move(i, 1)}>↓</button>
                      <button type="button" className="ad-mini del" onClick={() => removeBlock(i)}>Remove</button>
                    </div>
                  </div>
                  {open && (
                    <div className="ad-sec-body">
                      <label>Heading (optional)</label>
                      <input value={b.heading} onChange={(e) => setBlock(i, 'heading', e.target.value)} />
                      <label>Text</label>
                      <textarea rows="5" value={b.text} onChange={(e) => setBlock(i, 'text', e.target.value)} />
                      <label>Bullet points (one per line, optional)</label>
                      <textarea rows="3" value={b.listText} onChange={(e) => setBlock(i, 'listText', e.target.value)} />
                      <label>Image URL (optional)</label>
                      <input value={b.image} onChange={(e) => setBlock(i, 'image', e.target.value)} />
                      {b.image && <img className="ad-thumb" src={b.image} alt="" />}
                      <label>Image alt text</label>
                      <input value={b.imageAlt} onChange={(e) => setBlock(i, 'imageAlt', e.target.value)} />
                      <label>Video URL (optional)</label>
                      <input value={b.video} placeholder="YouTube link or an uploaded .mp4 link" onChange={(e) => setBlock(i, 'video', e.target.value)} />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="ad-sec-add">
              <button type="button" className="ad-ghost" onClick={addBlock}>＋ Add block</button>
            </div>
          </div>

          <div className="ad-card">
            <h3>Meta tags &amp; SEO</h3>
            <label>Meta title <span className={okT ? 'ok' : ''}>{len(form.seoTitle)}/60</span></label>
            <input value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} />
            <label>Meta description <span className={okD ? 'ok' : ''}>{len(form.metaDescription)}/160</span></label>
            <textarea rows="3" value={form.metaDescription} onChange={(e) => set('metaDescription', e.target.value)} />
            <label>Focus keyword</label>
            <input value={form.keywords} onChange={(e) => set('keywords', e.target.value)} />
            <label>Share image URL (OG image)</label>
            <input value={form.ogImage} placeholder="Shown on WhatsApp / LinkedIn shares" onChange={(e) => set('ogImage', e.target.value)} />
            <label>Visible on Google?</label>
            <select value={form.indexable ? '1' : '0'} onChange={(e) => set('indexable', e.target.value === '1')}>
              <option value="1">Yes – index this article</option>
              <option value="0">No – hide from Google</option>
            </select>
          </div>

          <div className="ad-actions">
            <button type="button" className="ad-ghost" onClick={() => save('draft')}>Save as draft</button>
            <button type="button" className="ad-btn" onClick={() => save('published')}>{form.status === 'published' ? 'Update published article' : 'Publish'}</button>
            {form.status === 'published' && <button type="button" className="ad-ghost" onClick={() => save('draft')}>Unpublish</button>}
            <span className="ad-msg">{msg}</span>
          </div>
        </div>

        <div>
          <div className="ad-card">
            <h3>Google preview</h3>
            <div className="ad-serp">
              <div className="u">{host} › insights › {slugShown}</div>
              <div className="t">{(form.seoTitle || form.title || 'Article title').slice(0, 60)}</div>
              <div className="d">{(form.metaDescription || form.excerpt || 'No meta description yet.').slice(0, 160)}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}