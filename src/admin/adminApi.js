import { getToken, logoutAdmin } from './adminAuth';

export const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const SITE = import.meta.env.VITE_SITE_URL || window.location.origin;

// turns /uploads/photo.jpg into http://localhost:5000/uploads/photo.jpg
export const fileUrl = (u) => (/^https?:\/\//.test(u) ? u : `${API}${u}`);

// One helper for every admin request. Adds the token and handles errors.
export async function api(path, options = {}) {
  const isForm = options.body instanceof FormData; // file uploads must not be sent as JSON

  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      Authorization: `Bearer ${getToken()}`,
      ...(options.headers || {}),
    },
  });

  let data = {};
  try { data = await res.json(); } catch { /* empty response */ }

  if (res.status === 401) {
    logoutAdmin();
    window.location.assign('/admin/login');
  }
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}
