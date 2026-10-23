import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { isAdmin, loginAdmin } from './adminAuth';
import { API } from './adminApi';
import './admin.css';

export default function AdminLogin() {
  const nav = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (isAdmin()) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = f.get('email');
    const password = f.get('password');
    if (!email || !password) return setError('Enter your email and password.');

    setBusy(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      loginAdmin(data.token);
      nav('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ad-login">
      <form className="ad-card ad-login-card" onSubmit={submit}>
        <h1>Planning Labs Admin</h1>
        <p className="ad-muted">Sign in to manage page content and SEO.</p>
        <label htmlFor="ad-email">Email</label>
        <input id="ad-email" name="email" type="email" autoComplete="username" />
        <label htmlFor="ad-pass">Password</label>
        <input id="ad-pass" name="password" type="password" autoComplete="current-password" />
        {error && <p className="ad-error" role="alert">{error}</p>}
        <button type="submit" className="ad-btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}
