/**
 * auth.js
 * Admin authentication — token stored in sessionStorage (cleared when browser closes).
 */

import { API_BASE, AUTH_STORAGE_KEY } from './config.js';

/**
 * Login with admin password
 */
export async function login(password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');

  sessionStorage.setItem(AUTH_STORAGE_KEY, data.token);
  return data;
}

/**
 * Logout admin
 */
export function logout() {
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new CustomEvent('admin:logout'));
}

/**
 * Get stored token
 */
export function getToken() {
  return sessionStorage.getItem(AUTH_STORAGE_KEY);
}

/**
 * Check if admin session is valid
 */
export async function isAdmin() {
  const token = getToken();
  if (!token) return false;

  try {
    const res = await fetch(`${API_BASE}/api/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Auth headers for API requests
 */
export function authHeaders() {
  const token = getToken();
  return token
    ? {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }
    : { 'Content-Type': 'application/json' };
}
