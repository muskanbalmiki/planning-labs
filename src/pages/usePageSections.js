import { useEffect, useState } from 'react';
import { API_BASE } from '../admin/adminUpload';

/*
  Lets ANY public page use text edited in the admin, while its own design,
  listings and forms stay in code.

  Example (inside Contact.jsx):

    const sections = usePageSections('/contact');
    const hero = getSection(sections, 'hero', { heading: 'Contact us', text: 'Old text' });
    ...
    <h1>{hero.heading}</h1>

  - While loading, or if the server is off, `sections` is null, so the fallback text is used.
  - Hidden sections are ignored.
*/
export default function usePageSections(slug) {
  const [sections, setSections] = useState(null);

  useEffect(() => {
    let live = true;
    setSections(null);
    fetch(`${API_BASE}/api/pages/content?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((p) => {
        if (live && p && Array.isArray(p.sections) && p.sections.length) setSections(p.sections);
      })
      .catch(() => {});
    return () => { live = false; };
  }, [slug]);

  return sections;
}

// the data of the first visible section of a type, or the fallback
export const getSection = (sections, type, fallback = {}) => {
  const found = sections && sections.find((s) => s.type === type && !s.hidden);
  return found ? { ...fallback, ...found.data } : fallback;
};