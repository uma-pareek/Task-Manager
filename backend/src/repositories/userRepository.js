import { query } from '../db/index.js';

export async function findByUsername(username) {
  const { rows } = await query(
    'SELECT id, username, password_hash FROM users WHERE username = $1',
    [username]
  );
  return rows[0] ?? null;
}

export async function create(username, passwordHash) {
  const { rows } = await query(
    'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username',
    [username, passwordHash]
  );
  return rows[0];
}
