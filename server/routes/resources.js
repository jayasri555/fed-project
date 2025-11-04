import { Router } from 'express';
import { getDb, isAdmin } from '../lib/db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const db = await getDb();
  const rows = db.prepare('SELECT * FROM resources ORDER BY created_at DESC').all();
  res.json(rows);
});

router.post('/', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, url, category } = req.body;
  const db = await getDb();
  const info = db
    .prepare('INSERT INTO resources (title, url, category) VALUES (?, ?, ?)')
    .run(title, url, category);
  res.status(201).json({ id: info.lastInsertRowid });
});

router.put('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, url, category } = req.body;
  const db = await getDb();
  const info = db
    .prepare('UPDATE resources SET title=?, url=?, category=? WHERE id=?')
    .run(title, url, category, req.params.id);
  res.json({ updated: info.changes });
});

router.delete('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const db = await getDb();
  const info = db.prepare('DELETE FROM resources WHERE id=?').run(req.params.id);
  res.json({ deleted: info.changes });
});

export default router;


