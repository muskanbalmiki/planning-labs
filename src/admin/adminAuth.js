// Stores the admin login token in the browser.
const KEY = 'token';

export const getToken = () => localStorage.getItem(KEY);
export const isAdmin = () => !!getToken();
export const loginAdmin = (token) => localStorage.setItem(KEY, token);
export const logoutAdmin = () => localStorage.removeItem(KEY);
