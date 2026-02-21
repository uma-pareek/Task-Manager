import * as taskRepository from '../repositories/taskRepository.js';
import { VALID_STATUSES } from '../utils/constants.js';

export async function list(userId, filterStatus) {
  return taskRepository.findByUserId(userId, {
    status: filterStatus && VALID_STATUSES.includes(filterStatus) ? filterStatus : undefined,
  });
}

export async function create(userId, { title, description }) {
  const t = typeof title === 'string' ? title.trim() : '';
  if (!t) {
    throw Object.assign(new Error('Task title is required'), { statusCode: 400 });
  }
  return taskRepository.create(userId, { title: t, description: description ?? '' });
}

export async function updateStatus(userId, taskId, status) {
  const id = parseInt(taskId, 10);
  if (Number.isNaN(id)) {
    throw Object.assign(new Error('Invalid task id'), { statusCode: 400 });
  }
  if (!VALID_STATUSES.includes(status)) {
    throw Object.assign(new Error('status must be Pending or Completed'), { statusCode: 400 });
  }
  const updated = await taskRepository.updateStatus(id, userId, status);
  if (!updated) {
    throw Object.assign(new Error('Task not found'), { statusCode: 404 });
  }
  return updated;
}

export async function remove(userId, taskId) {
  const id = parseInt(taskId, 10);
  if (Number.isNaN(id)) {
    throw Object.assign(new Error('Invalid task id'), { statusCode: 400 });
  }
  const deleted = await taskRepository.remove(id, userId);
  if (!deleted) {
    throw Object.assign(new Error('Task not found'), { statusCode: 404 });
  }
}
