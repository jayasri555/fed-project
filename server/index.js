import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { getDb } from './lib/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Simple session mock: role passed via header X-Role (user|admin) or query for dev
app.use((req, _res, next) => {
  const role = req.header('X-Role') || req.query.role || 'user';
  req.session = { role: role === 'admin' ? 'admin' : 'user' };
  next();
});

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Mount routes
import lessonsRouter from './routes/lessons.js';
import projectsRouter from './routes/projects.js';
import resourcesRouter from './routes/resources.js';
import progressRouter from './routes/progress.js';
import authRouter from './routes/auth.js';

app.use('/api/lessons', lessonsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/resources', resourcesRouter);
app.use('/api/progress', progressRouter);
app.use('/api/auth', authRouter);

// Ensure DB initialized before start
async function start() {
  await getDb();
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start();


