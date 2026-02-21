import { request } from './client.js';

export async function login(username, password) {
  return request('/auth/login', { method: 'POST', auth: false, body: { username, password } });
}

export async function register(username, password) {
  return request('/auth/register', { method: 'POST', auth: false, body: { username, password } });
}
