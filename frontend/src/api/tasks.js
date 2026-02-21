import { request } from './client.js';

export async function getTasks(statusFilter) {
  const path = statusFilter ? `/tasks?status=${encodeURIComponent(statusFilter)}` : '/tasks';
  const result = await request(path);
  if (result?.unauthorized) return null;
  return result;
}

export async function createTask(title, description) {
  return request('/tasks', {
    method: 'POST',
    body: { title: title.trim(), description: description || '' },
  });
}

export async function updateTaskStatus(id, status) {
  return request(`/tasks/${id}`, { method: 'PUT', body: { status } });
}

export async function deleteTask(id) {
  const result = await request(`/tasks/${id}`, { method: 'DELETE' });
  if (result?.unauthorized) return result;
}
