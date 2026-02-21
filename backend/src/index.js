import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { initDb } from './db/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

app.get('/health', (_, res) => res.json({ ok: true }));

app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(config.port, () =>
      console.log(`API running on http://localhost:${config.port}`)
    );
  } catch (err) {
    console.error('Failed to start:', err.message);
    process.exit(1);
  }
}

start();
