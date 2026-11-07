// Address of your server. Change it here if your server is not on port 5000.
export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

import * as auth from './adminAuth';

// finds the admin login token the same way the rest of the admin stores it
function getToken() {
  const fn = auth.getToken || auth.token || auth.getAdminToken;
  if (typeof fn === 'function') return fn();
  for (const k of ['adminToken', 'admin_token', 'token', 'pl_admin_token', 'pl_token']) {
    const v = localStorage.getItem(k) || sessionStorage.getItem(k);
    if (v) return v;
  }
  return '';
}

// sends a file from the computer to the server and returns its public web address
export async function uploadFile(file) {
  const fd = new FormData();
  fd.append('file', file);
  const token = getToken();
  let res;
  try {
    res = await fetch(`${API_BASE}/api/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: fd,
    });
  } catch (e) {
    throw new Error(`Cannot reach the server at ${API_BASE}. Check that the server is running and that multer is installed.`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Upload failed (${res.status})`);
  return data.url;
}