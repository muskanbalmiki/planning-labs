import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { api, SITE } from '../adminApi';
import { checks, len, score, tone, words } from '../seo';
import { SECTION_TYPES } from '../sectionTypes';
import { PAGE_SEEDS, mergeCaseDetail } from '../Pageseeds';
import { uploadFile } from '../adminUpload';

const uid = () => Math.random().toString(36).slice(2, 10);

const isEmbed = (u = '') => /youtube\.com|youtu\.be|vimeo\.com/.test(u);

// image / video: pick a file from the computer, it is uploaded and shown here
function FileField({ def, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const isVideo = def.type === 'video';
  const v = value ?? '';

  const pick = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = ''; // lets the same file be chosen again
    if (!file) return;
    setBusy(true);
    setErr('');
    try {
      onChange(await uploadFile(file));
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ad-sec-field">
      <label>{def.label}</label>

      {v && !isVideo && <img className="ad-thumb" src={v} alt="" />}
      {v && isVideo && !isEmbed(v) && <video className="ad-thumb" src={v} controls preload="metadata" />}
      {v && isVideo && isEmbed(v) && <div className="ad-hint">Video link added. It will play on the live page.</div>}

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 6 }}>
        <label className="ad-ghost" style={{ cursor: busy ? 'wait' : 'pointer' }}>
          <input
            type="file"
            hidden
            disabled={busy}
            accept={isVideo ? 'video/*' : 'image/png,image/jpeg,image/webp,image/gif,image/avif'}
            onChange={pick}
          />
          {busy ? 'Uploading…' : v ? `Replace ${isVideo ? 'video' : 'image'}` : `Choose ${isVideo ? 'video' : 'image'} from computer`}
        </label>
        {v && (
          <button type="button" className="ad-mini del" onClick={() => onChange('')}>Remove</button>
        )}
      </div>

      {isVideo && (
        <input
          style={{ marginTop: 8 }}
          value={isEmbed(v) ? v : ''}
          placeholder="Or paste a YouTube / Vimeo link"
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {err && <div className="ad-hint" style={{ color: '#ff8a8a' }}>{err}</div>}
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

// several photos: add from the computer (many at once), reorder, remove. Stored one address per line.
function ImagesField({ def, value, onChange }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const list = (value || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const save = (arr) => onChange(arr.join('\n'));

  const pick = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;
    setBusy(true);
    setErr('');
    const added = [];
    try {
      for (const f of files) added.push(await uploadFile(f));
    } catch (x) {
      setErr(x.message);
    } finally {
      if (added.length) save([...list, ...added]);
      setBusy(false);
    }
  };
  const move = (i, d) => {
    const a = [...list];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    save(a);
  };

  return (
    <div className="ad-sec-field">
      <label>{def.label} ({list.length})</label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 10, marginTop: 6 }}>
        {list.map((src, i) => (
          <div key={src + i}>
            {/gradient\(/.test(src)
              ? <div className="ad-thumb" style={{ width: '100%', height: 90, background: src, borderRadius: 8 }} />
              : <img className="ad-thumb" src={src} alt="" style={{ width: '100%', height: 90, objectFit: 'cover' }} />}
            <div style={{ display: 'flex', gap: 4, marginTop: 4, alignItems: 'center' }}>
              <span className="ad-hint" style={{ marginRight: 'auto' }}>{i + 1}</span>
              <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)} title="Move earlier">←</button>
              <button type="button" className="ad-mini" disabled={i === list.length - 1} onClick={() => move(i, 1)} title="Move later">→</button>
              <button type="button" className="ad-mini del" onClick={() => save(list.filter((_, k) => k !== i))} title="Remove">✕</button>
            </div>
          </div>
        ))}
      </div>
      <label className="ad-ghost" style={{ cursor: busy ? 'wait' : 'pointer', display: 'inline-block', marginTop: 10 }}>
        <input type="file" multiple hidden disabled={busy} accept="image/png,image/jpeg,image/webp,image/gif,image/avif" onChange={pick} />
        {busy ? 'Uploading…' : 'Add photos from computer'}
      </label>
      {err && <div className="ad-hint" style={{ color: '#ff8a8a' }}>{err}</div>}
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

// ---- project cards: one line per project  ->  Title | category | industry | year | service | photo1;photo2 ----
const clean = (t) => String(t || '').replace(/[|\n\r]/g, ' ').trim();
const parseRows = (text = '') =>
  text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const [title = '', category = 'experiential', industry = '', year = '', service = '', photos = ''] =
      l.split('|').map((x) => x.trim());
    return {
      title, category: category.toLowerCase() === 'digital' ? 'digital' : 'experiential',
      industry, year, service,
      photos: photos.split(';').map((x) => x.trim()).filter(Boolean),
    };
  });
const toLine = (r) =>
  [clean(r.title), r.category, clean(r.industry), clean(r.year), clean(r.service), (r.photos || []).join(';')].join(' | ');

function ProjectsField({ def, value, onChange }) {
  const rows = parseRows(value);
  const [open, setOpen] = useState(-1);
  const save = (list) => onChange(list.map(toLine).join('\n'));
  const set = (i, patch) => save(rows.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  const move = (i, d) => {
    const a = [...rows];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    save(a);
    setOpen(j);
  };
  const remove = (i) => {
    if (!window.confirm(`Remove "${rows[i].title || 'this project'}"?`)) return;
    save(rows.filter((_, k) => k !== i));
    setOpen(-1);
  };
  const add = () => {
    save([...rows, { title: 'New project', category: 'experiential', industry: '', year: String(new Date().getFullYear()), service: '', photos: [] }]);
    setOpen(rows.length);
  };
  const industries = [...new Set(rows.map((r) => r.industry).filter(Boolean))];

  return (
    <div className="ad-sec-field">
      <label>{def.label} ({rows.length})</label>

      {rows.map((r, i) => (
        <div key={i} className="ad-sec" style={{ marginTop: 6 }}>
          <div className="ad-sec-head">
            <button type="button" className="ad-sec-title" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="ad-sec-no">{i + 1}</span>
              <span>{r.title || 'Untitled project'}</span>
              <small>{r.category} · {r.photos.length} photo{r.photos.length === 1 ? '' : 's'}</small>
            </button>
            <div className="ad-sec-tools">
              <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" className="ad-mini" disabled={i === rows.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button type="button" className="ad-mini del" onClick={() => remove(i)}>Remove</button>
            </div>
          </div>

          {open === i && (
            <div className="ad-sec-body">
              <div className="ad-sec-field">
                <label>Project title</label>
                <input value={r.title} onChange={(e) => set(i, { title: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Category</label>
                <select value={r.category} onChange={(e) => set(i, { category: e.target.value })}>
                  <option value="experiential">Experiential</option>
                  <option value="digital">Digital</option>
                </select>
              </div>
              <div className="ad-sec-field">
                <label>Industry</label>
                <input list={`ind-${def.key}`} value={r.industry} onChange={(e) => set(i, { industry: e.target.value })} />
                <datalist id={`ind-${def.key}`}>{industries.map((x) => <option key={x} value={x} />)}</datalist>
              </div>
              <div className="ad-sec-field">
                <label>Year</label>
                <input value={r.year} onChange={(e) => set(i, { year: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Service</label>
                <input value={r.service} onChange={(e) => set(i, { service: e.target.value })} />
              </div>
              <ImagesField
                def={{ label: 'Photos', hint: 'The first photo is the card photo. All photos open in the gallery.' }}
                value={r.photos.join('\n')}
                onChange={(v) => set(i, { photos: v.split('\n').map((x) => x.trim()).filter(Boolean) })}
              />
            </div>
          )}
        </div>
      ))}

      <button type="button" className="ad-ghost" style={{ marginTop: 10 }} onClick={add}>＋ Add project</button>
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

// ---- case study cards of the list page (stored as JSON text, because titles can contain "|") ----
const parseCases = (text) => {
  try {
    const a = JSON.parse(text || '[]');
    return Array.isArray(a) ? a : [];
  } catch (e) {
    return [];
  }
};
const GRADIENT = {
  experiential: 'linear-gradient(135deg,#ffc756,#3d1a08)',
  digital: 'linear-gradient(135deg,#b89bdd,#1a1024)',
};

const nextCaseId = (cards) => {
  const nums = cards.map((c) => /^cs(\d+)$/.exec(c.id || '')).filter(Boolean).map((m) => Number(m[1]));
  return `cs${(nums.length ? Math.max(...nums) : 0) + 1}`;
};

function CasesField({ def, value, onChange }) {
  const cards = parseCases(value);
  const [open, setOpen] = useState(-1);
  const save = (list) => onChange(JSON.stringify(list));
  const set = (i, patch) => save(cards.map((c, k) => (k === i ? { ...c, ...patch } : c)));
  const move = (i, d) => {
    const a = [...cards];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    save(a);
    setOpen(j);
  };
  const remove = (i) => {
    if (!window.confirm(`Remove "${cards[i].title || 'this case study'}" (its card and its page)?`)) return;
    save(cards.filter((_, k) => k !== i));
    setOpen(-1);
  };
  const verticals = [...new Set(['Experiential Marketing', 'Digital Marketing', ...cards.map((c) => c.vertical).filter(Boolean)])];

  const add = () => {
    save([
      ...cards,
      {
        id: nextCaseId(cards), vertical: 'Experiential Marketing', title: 'New case study', text: '', image: '',
        cover: GRADIENT.experiential, industry: '', client: '', heroImage: '', summary: '', body: '', gallery: '',
        moreHeading: 'More from the event',
      },
    ]);
    setOpen(cards.length);
  };

  const part = (t) => (
    <div style={{ margin: '18px 0 4px', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,.12)', fontWeight: 700 }}>{t}</div>
  );

  return (
    <div className="ad-sec-field">
      <label>{def.label} ({cards.length})</label>

      {cards.map((c, i) => {
        const dv = mergeCaseDetail(c); // card values, else the current text from data/caseStudies.js
        return (
          <div key={i} className="ad-sec" style={{ marginTop: 6 }}>
            <div className="ad-sec-head">
              <button type="button" className="ad-sec-title" onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="ad-sec-no">{i + 1}</span>
                <span>{c.title || 'Untitled'}</span>
                <small>{c.vertical}</small>
              </button>
              <div className="ad-sec-tools">
                <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                <button type="button" className="ad-mini" disabled={i === cards.length - 1} onClick={() => move(i, 1)}>↓</button>
                <button type="button" className="ad-mini del" onClick={() => remove(i)}>Remove</button>
              </div>
            </div>

            {open === i && (
              <div className="ad-sec-body">
                {part('1. Card on the list page')}
                <div className="ad-sec-field">
                  <label>Title (also the title of the detail page)</label>
                  <input value={c.title || ''} onChange={(e) => set(i, { title: e.target.value })} />
                </div>
                <div className="ad-sec-field">
                  <label>Category</label>
                  <select
                    value={c.vertical || ''}
                    onChange={(e) => {
                      const v = e.target.value;
                      const digital = v.toLowerCase().includes('digital');
                      set(i, { vertical: v, cover: c.image ? c.cover : GRADIENT[digital ? 'digital' : 'experiential'] });
                    }}
                  >
                    {verticals.map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <div className="ad-sec-field">
                  <label>Short description (shown on the card)</label>
                  <textarea rows="3" value={c.text || ''} onChange={(e) => set(i, { text: e.target.value })} />
                </div>
                <FileField
                  def={{ type: 'image', label: 'Card photo', hint: 'Shown on the card. Without a photo, the colour of the card is used.' }}
                  value={c.image || ''}
                  onChange={(v) => set(i, { image: v })}
                />
                <div className="ad-sec-field">
                  <label>Web address id</label>
                  <input
                    value={c.id || ''}
                    onChange={(e) => set(i, { id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                  />
                  <div className="ad-hint">The detail page opens at /case-studies/{c.id || '...'}. Change it only for a new case study.</div>
                </div>

                {part('2. Detail page')}
                <div className="ad-sec-field">
                  <label>Industry (shown in the small label: Case study · Industry)</label>
                  <input value={dv.industry || ''} onChange={(e) => set(i, { industry: e.target.value })} />
                </div>
                <div className="ad-sec-field">
                  <label>Client name</label>
                  <input value={dv.client || ''} onChange={(e) => set(i, { client: e.target.value })} />
                </div>
                <FileField
                  def={{ type: 'image', label: 'Banner photo (optional)', hint: 'Leave empty to keep the colour gradient behind the title.' }}
                  value={dv.heroImage || ''}
                  onChange={(v) => set(i, { heroImage: v })}
                />
                <div className="ad-sec-field">
                  <label>Short intro</label>
                  <textarea rows="3" value={dv.summary || ''} onChange={(e) => set(i, { summary: e.target.value })} />
                </div>
                <div className="ad-sec-field">
                  <label>Article</label>
                  <textarea rows="18" value={dv.body || ''} onChange={(e) => set(i, { body: e.target.value })} />
                  <div className="ad-hint">
                    Start a line with ## for a heading and with - for a bullet. Any other line is a paragraph. Leave a blank line between blocks.
                  </div>
                </div>
                <ImagesField
                  def={{ label: 'Photos', hint: 'The first 3 photos sit beside the text. The rest show in a grid below.' }}
                  value={dv.gallery || ''}
                  onChange={(v) => set(i, { gallery: v })}
                />
                <div className="ad-sec-field">
                  <label>Heading above the extra photos</label>
                  <input value={dv.moreHeading || ''} onChange={(e) => set(i, { moreHeading: e.target.value })} />
                </div>
              </div>
            )}
          </div>
        );
      })}

      <button type="button" className="ad-ghost" style={{ marginTop: 10 }} onClick={add}>＋ Add case study</button>
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

// ---- blog cards of the Insights list page (stored as JSON text) ----
function PostsField({ def, value, onChange }) {
  const { pages = [] } = useOutletContext();
  const cards = parseCases(value);
  const [open, setOpen] = useState(-1);
  const save = (list) => onChange(JSON.stringify(list));
  const set = (i, patch) => save(cards.map((c, k) => (k === i ? { ...c, ...patch } : c)));
  const move = (i, d) => {
    const a = [...cards];
    const j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    save(a);
    setOpen(j);
  };
  const remove = (i) => {
    if (!window.confirm(`Remove the card "${cards[i].title || 'this article'}" from the list?`)) return;
    save(cards.filter((_, k) => k !== i));
    setOpen(-1);
  };
  const targets = pages.filter((p) => (p.slug || '').startsWith('/insights/'));
  const cats = [...new Set(['Experiential', 'Digital', ...cards.map((c) => c.category).filter(Boolean)])];
  const add = () => {
    save([...cards, { slug: '', category: 'Experiential', title: 'New article', text: '', date: '', readTime: '', image: '', cover: '' }]);
    setOpen(cards.length);
  };

  return (
    <div className="ad-sec-field">
      <label>{def.label} ({cards.length})</label>

      {cards.map((c, i) => (
        <div key={i} className="ad-sec" style={{ marginTop: 6 }}>
          <div className="ad-sec-head">
            <button type="button" className="ad-sec-title" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="ad-sec-no">{i + 1}</span>
              <span>{c.title || 'Untitled'}</span>
              <small>{c.category}</small>
            </button>
            <div className="ad-sec-tools">
              <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" className="ad-mini" disabled={i === cards.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button type="button" className="ad-mini del" onClick={() => remove(i)}>Remove</button>
            </div>
          </div>

          {open === i && (
            <div className="ad-sec-body">
              <div className="ad-sec-field">
                <label>Title</label>
                <input value={c.title || ''} onChange={(e) => set(i, { title: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Category</label>
                <select value={c.category || ''} onChange={(e) => set(i, { category: e.target.value })}>
                  {cats.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div className="ad-sec-field">
                <label>Short description</label>
                <textarea rows="3" value={c.text || ''} onChange={(e) => set(i, { text: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Date</label>
                <input value={c.date || ''} placeholder="2026-07-09" onChange={(e) => set(i, { date: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Read time</label>
                <input value={c.readTime || ''} placeholder="5 min read" onChange={(e) => set(i, { readTime: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Opens this article page</label>
                <select value={c.slug || ''} onChange={(e) => set(i, { slug: e.target.value })}>
                  <option value="">— choose a page —</option>
                  {targets.map((p) => {
                    const slug = p.slug.replace('/insights/', '');
                    return <option key={p._id} value={slug}>{p.name}</option>;
                  })}
                  {c.slug && !targets.some((p) => p.slug === `/insights/${c.slug}`) && (
                    <option value={c.slug}>{c.slug}</option>
                  )}
                </select>
                <div className="ad-hint">
                  To add a new article: create its page first (＋ New page, address /insights/my-article), then choose it here.
                </div>
              </div>
              <FileField
                def={{ type: 'image', label: 'Card photo', hint: 'Shown on the card. Without a photo, the colour of the card is used.' }}
                value={c.image || ''}
                onChange={(v) => set(i, { image: v })}
              />
            </div>
          )}
        </div>
      ))}

      <button type="button" className="ad-ghost" style={{ marginTop: 10 }} onClick={add}>＋ Add blog card</button>
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

// ---- open roles of the Careers page (stored as JSON text) ----
const nextJobId = (list) => {
  const nums = list.map((j) => /^j(\d+)$/.exec(j.id || '')).filter(Boolean).map((m) => Number(m[1]));
  return `j${(nums.length ? Math.max(...nums) : 0) + 1}`;
};

function JobsField({ def, value, onChange }) {
  const jobs = parseCases(value);
  const [open, setOpen] = useState(-1);
  const save = (list) => onChange(JSON.stringify(list));
  const set = (i, patch) => save(jobs.map((j, k) => (k === i ? { ...j, ...patch } : j)));
  const move = (i, d) => {
    const a = [...jobs];
    const t = i + d;
    if (t < 0 || t >= a.length) return;
    [a[i], a[t]] = [a[t], a[i]];
    save(a);
    setOpen(t);
  };
  const remove = (i) => {
    if (!window.confirm(`Remove the role "${jobs[i].title || 'this role'}"?`)) return;
    save(jobs.filter((_, k) => k !== i));
    setOpen(-1);
  };
  const depts = [...new Set(jobs.map((j) => j.department).filter(Boolean))];
  const add = () => {
    save([
      ...jobs,
      { id: nextJobId(jobs), title: 'New role', department: depts[0] || '', location: 'Mumbai', type: 'Full-time', experience: '', description: '', applyUrl: '' },
    ]);
    setOpen(jobs.length);
  };

  return (
    <div className="ad-sec-field">
      <label>{def.label} ({jobs.length})</label>

      {jobs.map((j, i) => (
        <div key={i} className="ad-sec" style={{ marginTop: 6 }}>
          <div className="ad-sec-head">
            <button type="button" className="ad-sec-title" onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="ad-sec-no">{i + 1}</span>
              <span>{j.title || 'Untitled role'}</span>
              <small>{j.department}</small>
            </button>
            <div className="ad-sec-tools">
              <button type="button" className="ad-mini" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button type="button" className="ad-mini" disabled={i === jobs.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button type="button" className="ad-mini del" onClick={() => remove(i)}>Remove</button>
            </div>
          </div>

          {open === i && (
            <div className="ad-sec-body">
              <div className="ad-sec-field">
                <label>Job title</label>
                <input value={j.title || ''} onChange={(e) => set(i, { title: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Department</label>
                <input list={`dept-${def.key}`} value={j.department || ''} onChange={(e) => set(i, { department: e.target.value })} />
                <datalist id={`dept-${def.key}`}>{depts.map((x) => <option key={x} value={x} />)}</datalist>
              </div>
              <div className="ad-sec-field">
                <label>Location</label>
                <input value={j.location || ''} onChange={(e) => set(i, { location: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Type</label>
                <input list="job-types" value={j.type || ''} onChange={(e) => set(i, { type: e.target.value })} />
                <datalist id="job-types">
                  <option value="Full-time" /><option value="Part-time" /><option value="Internship" /><option value="Contract" />
                </datalist>
              </div>
              <div className="ad-sec-field">
                <label>Experience (optional)</label>
                <input value={j.experience || ''} placeholder="Example: 3-5 years" onChange={(e) => set(i, { experience: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Description</label>
                <textarea rows="4" value={j.description || ''} onChange={(e) => set(i, { description: e.target.value })} />
              </div>
              <div className="ad-sec-field">
                <label>Apply link for this role (optional)</label>
                <input value={j.applyUrl || ''} placeholder="Leave empty to use the general apply link" onChange={(e) => set(i, { applyUrl: e.target.value })} />
              </div>
            </div>
          )}
        </div>
      ))}

      <button type="button" className="ad-ghost" style={{ marginTop: 10 }} onClick={add}>＋ Add role</button>
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

function Field({ def, value, onChange }) {
  if (def.type === 'image' || def.type === 'video') {
    return <FileField def={def} value={value} onChange={onChange} />;
  }
  if (def.type === 'images') {
    return <ImagesField def={def} value={value} onChange={onChange} />;
  }
  if (def.type === 'projects') {
    return <ProjectsField def={def} value={value} onChange={onChange} />;
  }
  if (def.type === 'cases') {
    return <CasesField def={def} value={value} onChange={onChange} />;
  }
  if (def.type === 'posts') {
    return <PostsField def={def} value={value} onChange={onChange} />;
  }
  if (def.type === 'jobs') {
    return <JobsField def={def} value={value} onChange={onChange} />;
  }
  const v = value ?? '';
  return (
    <div className="ad-sec-field">
      <label>{def.label}</label>
      {def.type === 'textarea' ? (
        <textarea rows={def.rows || 3} value={v} onChange={(e) => onChange(e.target.value)} />
      ) : def.type === 'select' ? (
        <select value={v || def.options[0][0]} onChange={(e) => onChange(e.target.value)}>
          {def.options.map(([val, lab]) => <option key={val} value={val}>{lab}</option>)}
        </select>
      ) : (
        <input value={v} onChange={(e) => onChange(e.target.value)} />
      )}
      {def.hint && <div className="ad-hint">{def.hint}</div>}
    </div>
  );
}

function EditPage() {
  const { id } = useParams();
  const { pages, setPages, loading } = useOutletContext();
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState('');
  const [openId, setOpenId] = useState('');
  const [addType, setAddType] = useState('banner');
  const [tab, setTab] = useState('content'); // 'content' opens first, 'seo' second

  // load the chosen page into the form
  useEffect(() => {
    const p = pages.find((x) => x._id === id);
    setForm(p ? { ...p, sections: p.sections || [] } : null);
    setOpenId('');
    setTab('content');
  }, [id, pages.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) return <p className="ad-muted">Loading…</p>;
  if (!form) return <p className="ad-muted">Page not found. <Link to="/admin/pages">Back to all pages</Link></p>;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const flash = (t) => { setMsg(t); setTimeout(() => setMsg(''), 2500); };

  /* ---------- sections ---------- */
  const changeSections = (fn) => setForm((f) => ({ ...f, sections: fn([...(f.sections || [])]) }));

  const addSection = () => {
    const sec = { id: uid(), type: addType, hidden: false, data: {} };
    changeSections((l) => [...l, sec]);
    setOpenId(sec.id);
  };
  const move = (i, dir) => changeSections((l) => {
    const j = i + dir;
    if (j < 0 || j >= l.length) return l;
    [l[i], l[j]] = [l[j], l[i]];
    return l;
  });
  const toggleHide = (i) => changeSections((l) => { l[i] = { ...l[i], hidden: !l[i].hidden }; return l; });
  const removeSection = (i) => {
    if (!window.confirm('Remove this section from the page?')) return;
    changeSections((l) => { l.splice(i, 1); return l; });
  };
  const setField = (i, key, val) => changeSections((l) => {
    l[i] = { ...l[i], data: { ...(l[i].data || {}), [key]: val } };
    return l;
  });

  // fill an empty page with the content that is live today (see pageSeeds.js)
  const seed = PAGE_SEEDS[form.slug];
  const loadCurrent = () => {
    if (!seed) return;
    setForm((f) => ({ ...f, sections: seed.map((x) => ({ id: uid(), hidden: false, ...x })) }));
    flash('Content loaded. Check it, then click Save page.');
  };

  /* ---------- save ---------- */
  const save = async () => {
    try {
      const saved = await api(`/api/pages/${form._id}`, { method: 'PUT', body: JSON.stringify(form) });
      setPages((list) => list.map((x) => (x._id === saved._id ? saved : x)));
      setForm({ ...saved, sections: saved.sections || [] });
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
  const secs = form.sections || [];

  const saveBar = (
    <div className="ad-actions">
      <button type="button" className="ad-btn" onClick={save}>Save page</button>
      {tab === 'seo' && <button type="button" className="ad-ghost" onClick={copyTags}>Copy meta tags</button>}
      <a className="ad-ghost" href={`${SITE}${form.slug}`} target="_blank" rel="noreferrer">Open page ↗</a>
      <span className="ad-msg">{msg}</span>
    </div>
  );

  return (
    <>
      <h1>{form.name}</h1>
      <p className="ad-sub">
        Live address: <a className="ad-url" href={`${SITE}${form.slug}`} target="_blank" rel="noreferrer">{SITE}{form.slug}</a>
      </p>

      {/* ---------- the two buttons ---------- */}
      <div className="ad-tabs" role="tablist" style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'content'}
          className={tab === 'content' ? 'ad-btn' : 'ad-ghost'}
          onClick={() => setTab('content')}
        >
          Page content, images &amp; videos
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'seo'}
          className={tab === 'seo' ? 'ad-btn' : 'ad-ghost'}
          onClick={() => setTab('seo')}
        >
          SEO
        </button>
      </div>

      {/* ================= TAB 1: PAGE CONTENT ================= */}
      {tab === 'content' && (
        <>
          <div className="ad-card">
            <h3>Main text</h3>
            <label>Page heading (H1)</label>
            <input value={form.h1 || ''} onChange={(e) => set('h1', e.target.value)} />

            <label>Main content <span>{words(form.body)} words</span></label>
            <textarea rows="8" value={form.body || ''} onChange={(e) => set('body', e.target.value)} />
          </div>

          <div className="ad-card">
            <h3>Page sections</h3>
            <div className="ad-hint" style={{ marginBottom: 10 }}>
              Sections appear on the page in this order. Add text, images and videos here.
              Hidden sections stay saved but are not shown.
            </div>

            {secs.length === 0 && (
              <div className="ad-sec-empty">
                No sections yet. Add the first one below.
                {seed && (
                  <div style={{ marginTop: 10 }}>
                    <button type="button" className="ad-btn" onClick={loadCurrent}>
                      Load current page content
                    </button>
                  </div>
                )}
              </div>
            )}

            {secs.map((sec, i) => {
              const def = SECTION_TYPES[sec.type];
              const open = openId === sec.id;
              return (
                <div key={sec.id} className={`ad-sec${sec.hidden ? ' off' : ''}`}>
                  <div className="ad-sec-head">
                    <button type="button" className="ad-sec-title" onClick={() => setOpenId(open ? '' : sec.id)}>
                      <span className="ad-sec-no">{i + 1}</span>
                      <span>{def ? def.label : 'Unknown section'}</span>
                      <small>{sec.data?.heading || ''}</small>
                    </button>
                    {sec.hidden && <em className="ad-badge">Hidden</em>}
                    <div className="ad-sec-tools">
                      <button type="button" className="ad-mini" title="Move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                      <button type="button" className="ad-mini" title="Move down" disabled={i === secs.length - 1} onClick={() => move(i, 1)}>↓</button>
                      <button type="button" className="ad-mini" onClick={() => toggleHide(i)}>{sec.hidden ? 'Show' : 'Hide'}</button>
                      <button type="button" className="ad-mini del" onClick={() => removeSection(i)}>Remove</button>
                    </div>
                  </div>

                  {open && def && (
                    <div className="ad-sec-body">
                      {def.fields.map((f) => (
                        <Field key={f.key} def={f} value={sec.data?.[f.key]} onChange={(v) => setField(i, f.key, v)} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="ad-sec-add">
              <select value={addType} onChange={(e) => setAddType(e.target.value)}>
                {Object.entries(SECTION_TYPES).map(([k, d]) => <option key={k} value={k}>{d.label}</option>)}
              </select>
              <button type="button" className="ad-ghost" onClick={addSection}>＋ Add section</button>
            </div>
          </div>

          {saveBar}
        </>
      )}

      {/* ================= TAB 2: SEO ================= */}
      {tab === 'seo' && (
        <div className="ad-two">
          <div>
            <div className="ad-card">
              <h3>Meta tags &amp; SEO</h3>

              <label>URL slug</label>
              <input value={form.slug || ''} readOnly />
              <div className="ad-hint">The slug is locked. Changing it after launch breaks old links.</div>

              <label>Page visible on Google?</label>
              <select value={form.indexable === false ? '0' : '1'} onChange={(e) => set('indexable', e.target.value === '1')}>
                <option value="1">Yes – index this page</option>
                <option value="0">No – hide from Google</option>
              </select>

              <hr />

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
            </div>

            {saveBar}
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
      )}
    </>
  );
}


/* ---------- ＋ New page: name + address, then straight into the editor ---------- */
const slugify = (t) =>
  '/' + String(t).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function NewPage() {
  const nav = useNavigate();
  const { setPages } = useOutletContext();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [touched, setTouched] = useState(false); // stop auto-filling once the address is typed by hand
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const create = async () => {
    setBusy(true);
    setMsg('');
    try {
      const saved = await api('/api/pages', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim(), slug: slug.trim(), status: 'published', sections: [] }),
      });
      setPages((list) => [...list, saved]);
      nav(`/admin/pages/${saved._id}`, { replace: true });
    } catch (e) {
      setMsg(e.message);
      setBusy(false);
    }
  };

  return (
    <>
      <h1>New page</h1>
      <p className="ad-sub">Choose a name and an address. Then add sections and photos on the next screen.</p>
      <div className="ad-card">
        <label>Page name</label>
        <input
          value={name}
          placeholder="Example: Diwali Offers"
          onChange={(e) => {
            setName(e.target.value);
            if (!touched) setSlug(slugify(e.target.value));
          }}
        />
        <label>Address (slug)</label>
        <input
          value={slug}
          placeholder="/diwali-offers"
          onChange={(e) => { setTouched(true); setSlug(e.target.value); }}
        />
        <div className="ad-hint">
          The page opens at this address on the website, for example {slug || '/diwali-offers'}. It cannot be changed later.
        </div>
        <div className="ad-actions">
          <button type="button" className="ad-btn" disabled={busy || !name.trim() || !slug.trim()} onClick={create}>
            Create page
          </button>
          <span className="ad-msg">{msg}</span>
        </div>
      </div>
    </>
  );
}

export default function PageEditor() {
  const { id } = useParams();
  return id === 'new' ? <NewPage /> : <EditPage />;
}