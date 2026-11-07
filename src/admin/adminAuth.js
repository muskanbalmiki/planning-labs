// Stores the admin login token and role in the browser.
const KEY = 'token';
const ROLE_KEY = 'adminRole';

export const getToken = () => localStorage.getItem(KEY);
export const isAdmin = () => !!getToken();

// role is 'admin' or 'editor'; until roles exist on the backend, everyone is admin
export const loginAdmin = (token, role = 'admin') => {
  localStorage.setItem(KEY, token);
  localStorage.setItem(ROLE_KEY, role);
};

export const logoutAdmin = () => {
  localStorage.removeItem(KEY);
  localStorage.removeItem(ROLE_KEY);
};

export const getRole = () => localStorage.getItem(ROLE_KEY) || 'admin';