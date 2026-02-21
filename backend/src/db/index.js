import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ...(process.env.NODE_ENV === 'production' && { ssl: { rejectUnauthorized: false } }),
});

export const query = (text, params) => pool.query(text, params);

export async function initDb() {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
  await query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Completed')),
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
  const { rows } = await query('SELECT COUNT(*) FROM users');
  if (parseInt(rows[0].count, 10) === 0) {
    const bcrypt = await import('bcryptjs');
    const hash = await bcrypt.default.hash('demo', 10);
    await query('INSERT INTO users (username, password_hash) VALUES ($1, $2)', ['demo', hash]);
  }
}

export default pool;
