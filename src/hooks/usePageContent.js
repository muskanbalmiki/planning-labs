import { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function usePageContent(slug) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(`${API}/api/pages/meta?slug=${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setData)
      .catch(() => {});
  }, [slug]);
  return data;
}