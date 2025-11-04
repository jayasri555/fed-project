import { Router } from 'express';
import { getDb, isAdmin } from '../lib/db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const db = await getDb();
  const rows = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
  res.json(rows);
});

router.post('/', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, description, difficulty } = req.body;
  const db = await getDb();
  const info = db
    .prepare('INSERT INTO projects (title, description, difficulty) VALUES (?, ?, ?)')
    .run(title, description, difficulty);
  res.status(201).json({ id: info.lastInsertRowid });
});

router.put('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, description, difficulty } = req.body;
  const db = await getDb();
  const info = db
    .prepare('UPDATE projects SET title=?, description=?, difficulty=? WHERE id=?')
    .run(title, description, difficulty, req.params.id);
  res.json({ updated: info.changes });
});

router.delete('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const db = await getDb();
  const info = db.prepare('DELETE FROM projects WHERE id=?').run(req.params.id);
  res.json({ deleted: info.changes });
});

export default router;


