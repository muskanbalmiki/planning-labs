import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function setMeta(selector, attr, value, create) {
  let el = document.querySelector(selector);
  if (!el) { el = document.createElement("meta"); create(el); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}

export default function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const slug = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    fetch(`${API}/api/pages/meta?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (!m) return;
        if (m.metaTitle) document.title = m.metaTitle;
        setMeta('meta[name="description"]', "content", m.metaDescription || "", (e) => (e.name = "description"));
        setMeta('meta[name="keywords"]', "content", m.keywords || "", (e) => (e.name = "keywords"));
        setMeta('meta[name="robots"]', "content", m.indexable ? "index,follow" : "noindex,nofollow", (e) => (e.name = "robots"));
        setMeta('meta[property="og:title"]', "content", m.metaTitle || "", (e) => e.setAttribute("property", "og:title"));
        setMeta('meta[property="og:description"]', "content", m.metaDescription || "", (e) => e.setAttribute("property", "og:description"));
        if (m.ogImage) setMeta('meta[property="og:image"]', "content", m.ogImage, (e) => e.setAttribute("property", "og:image"));
      })
      .catch(() => {});
  }, [pathname]);
}