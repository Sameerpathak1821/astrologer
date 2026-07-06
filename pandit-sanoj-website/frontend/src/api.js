// Thin API client.
// In development, the Vite dev server proxies /api to the local Node backend.
// In production (GitHub Pages), set VITE_API_URL to your deployed backend,
// e.g. https://your-service.onrender.com
const BASE = import.meta.env.VITE_API_URL || '';
const TOKEN_KEY = 'sp_token';
const USER_KEY = 'sp_user';

export function getToken() { return localStorage.getItem(TOKEN_KEY); }
export function getStoredUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; }
}
export function saveSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export const api = {
  signup: body => request(`${BASE}/api/auth/signup`, { method: 'POST', body: JSON.stringify(body) }),
  login: body => request(`${BASE}/api/auth/login`, { method: 'POST', body: JSON.stringify(body) }),
  customers: () => request(`${BASE}/api/customers`)
};
