import { useEffect, useState } from 'react';
import { api, fileUrl } from '../adminApi';
import '../media.css';

const MAX = 100 * 1024 * 1024; // 100 MB, same limit as the backend
const mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;

export default function Media() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    api('/api/media')
      .then((d) => setItems(Array.isArray(d) ? d : []))
      .catch((e) => setError(e.message));
  }, []);

  const upload = async (files) => {
    setError('');
    const ok = [...files].filter((f) => {
      if (!/^(image|video)\//.test(f.type)) { setError(`${f.name} is not an image or video.`); return false; }
      if (f.size > MAX) { setError(`${f.name} is larger than 100 MB.`); return false; }
      return true;
    });
    if (!ok.length) return;

    const fd = new FormData();
    ok.forEach((f) => fd.append('files', f));
    setBusy(true);
    try {
      const saved = await api('/api/media', { method: 'POST', body: fd });
      setItems((cur) => [...saved, ...cur]);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete ${item.name}? Pages using this file will show a broken image.`)) return;
    try {
      await api(`/api/media/${item._id}`, { method: 'DELETE' });
      setItems((cur) => cur.filter((i) => i._id !== item._id));
    } catch (e) {
      setError(e.message);
    }
  };

  const copy = async (item) => {
    try {
      await navigator.clipboard.writeText(fileUrl(item.url));
      setCopied(item._id);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      setError('Could not copy the link.');
    }
  };

  const shown = filter === 'all' ? items : items.filter((i) => i.kind === filter);

  return (
    <>
      <h1>Media library</h1>
      <p className="ad-sub">Upload the images and videos used across the website. Copy a file’s link and paste it into any page.</p>

      <label
        className={`md-drop${drag ? ' drag' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
      >
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          hidden
          onChange={(e) => { upload(e.target.files); e.target.value = ''; }}
        />
        <span className="md-icon">⬆</span>
        <strong>{busy ? 'Uploading…' : 'Drop files here or click to choose'}</strong>
        <small>Images and videos, up to 100 MB each</small>
      </label>

      {error && <p className="ad-error" role="alert">{error}</p>}

      <div className="ad-toolbar">
        <div className="ad-chips">
          {[['all', 'All'], ['image', 'Images'], ['video', 'Videos']].map(([k, l]) => (
            <button key={k} type="button" className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
        <span className="ad-muted">{shown.length} files</span>
      </div>

      {shown.length === 0 ? (
        <div className="ad-card ad-center">
          <p><strong>No media yet</strong></p>
          <p className="ad-muted">Upload your first image or video above.</p>
        </div>
      ) : (
        <div className="md-grid">
          {shown.map((i) => (
            <figure key={i._id} className="ad-card md-tile">
              {i.kind === 'video'
                ? <video src={fileUrl(i.url)} muted preload="metadata" />
                : <img src={fileUrl(i.url)} alt={i.name} loading="lazy" />}
              <figcaption>
                <span title={i.name}>{i.name}</span>
                <small>{mb(i.size)}</small>
              </figcaption>
              <div className="md-actions">
                <button type="button" onClick={() => copy(i)}>{copied === i._id ? 'Copied ✓' : 'Copy link'}</button>
                <button type="button" className="danger" onClick={() => remove(i)}>Delete</button>
              </div>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
