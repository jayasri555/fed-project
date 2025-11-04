import { Router } from 'express';
import { getDb, isAdmin } from '../lib/db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const db = await getDb();
  const rows = db.prepare('SELECT * FROM lessons ORDER BY created_at DESC').all();
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const db = await getDb();
  const row = db.prepare('SELECT * FROM lessons WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
});

router.post('/', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, content, topic } = req.body;
  const db = await getDb();
  const info = db
    .prepare('INSERT INTO lessons (title, content, topic) VALUES (?, ?, ?)')
    .run(title, content, topic);
  res.status(201).json({ id: info.lastInsertRowid });
});

router.put('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const { title, content, topic } = req.body;
  const db = await getDb();
  const info = db
    .prepare('UPDATE lessons SET title=?, content=?, topic=? WHERE id=?')
    .run(title, content, topic, req.params.id);
  res.json({ updated: info.changes });
});

router.delete('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const db = await getDb();
  const info = db.prepare('DELETE FROM lessons WHERE id=?').run(req.params.id);
  res.json({ deleted: info.changes });
});

export default router;


