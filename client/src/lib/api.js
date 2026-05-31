const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('sebar_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiGet(url) {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    credentials: 'include',
  });
  return response.json();
}

export async function apiPost(url, body) {
  const response = await fetch(`${API_BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  return response.json();
}

export async function apiPatch(url, body) {
  const response = await fetch(`${API_BASE}${url}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  return response.json();
}

export async function apiDelete(url) {
  const response = await fetch(`${API_BASE}${url}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    credentials: 'include',
  });
  return response.json();
}

export function setToken(token) {
  localStorage.setItem('sebar_token', token);
}

export function getToken() {
  return localStorage.getItem('sebar_token');
}

export function logout() {
  localStorage.removeItem('sebar_token');
  localStorage.removeItem('sebar_user');
}
