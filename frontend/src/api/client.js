const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getToken() {
  return localStorage.getItem('token');
}

export function getAuthHeaders(includeAuth = true) {
  const headers = { 'Content-Type': 'application/json' };
  if (includeAuth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function request(path, options = {}) {
  const { auth = true, body, method = 'GET' } = options;
  const url = path.startsWith('http') ? path : `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    method,
    headers: getAuthHeaders(auth),
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  if (res.status === 204) return undefined;
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) return { unauthorized: true, data };
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}
