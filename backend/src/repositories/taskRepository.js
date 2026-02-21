import { query } from '../db/index.js';
import { TASK_STATUS } from '../utils/constants.js';

export async function findByUserId(userId, options = {}) {
  const { status } = options;
  let sql = `
    SELECT id, title, description, status, created_at
    FROM tasks
    WHERE user_id = $1
  `;
  const params = [userId];
  if (status === TASK_STATUS.PENDING || status === TASK_STATUS.COMPLETED) {
    sql += ' AND status = $2';
    params.push(status);
  }
  sql += ' ORDER BY created_at DESC';
  const { rows } = await query(sql, params);
  return rows;
}

export async function create(userId, { title, description }) {
  const { rows } = await query(
    `INSERT INTO tasks (user_id, title, description, status)
     VALUES ($1, $2, $3, $4)
     RETURNING id, title, description, status, created_at`,
    [userId, title, description || '', TASK_STATUS.PENDING]
  );
  return rows[0];
}

export async function findByIdAndUserId(id, userId) {
  const { rows } = await query(
    'SELECT id, title, description, status, created_at FROM tasks WHERE id = $1 AND user_id = $2',
    [id, userId]
  );
  return rows[0] ?? null;
}

export async function updateStatus(id, userId, status) {
  const { rows } = await query(
    `UPDATE tasks SET status = $1 WHERE id = $2 AND user_id = $3
     RETURNING id, title, description, status, created_at`,
    [status, id, userId]
  );
  return rows[0] ?? null;
}

export async function remove(id, userId) {
  const { rowCount } = await query('DELETE FROM tasks WHERE id = $1 AND user_id = $2', [id, userId]);
  return rowCount > 0;
}
