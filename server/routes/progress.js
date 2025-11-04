import { Router } from 'express';
import { getDb, isAdmin } from '../lib/db.js';

const router = Router();

router.get('/', async (req, res) => {
  const db = await getDb();
  const user = req.query.user || null;
  let rows;
  if (user) {
    rows = db.prepare('SELECT * FROM progress WHERE user_name = ? ORDER BY updated_at DESC').all(user);
  } else {
    rows = db.prepare('SELECT * FROM progress ORDER BY updated_at DESC').all();
  }
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { user_name, goal, status, notes } = req.body;
  if (!user_name || !goal || !status) return res.status(400).json({ error: 'Missing fields' });
  const db = await getDb();
  const info = db
    .prepare('INSERT INTO progress (user_name, goal, status, notes) VALUES (?, ?, ?, ?)')
    .run(user_name, goal, status, notes || '');
  res.status(201).json({ id: info.lastInsertRowid });
});

router.put('/:id', async (req, res) => {
  const { status, notes } = req.body;
  const db = await getDb();
  const info = db
    .prepare("UPDATE progress SET status=?, notes=?, updated_at=datetime('now') WHERE id=?")
    .run(status, notes || '', req.params.id);
  res.json({ updated: info.changes });
});

router.delete('/:id', async (req, res) => {
  if (!isAdmin(req)) return res.status(403).json({ error: 'Forbidden' });
  const db = await getDb();
  const info = db.prepare('DELETE FROM progress WHERE id=?').run(req.params.id);
  res.json({ deleted: info.changes });
});

export default router;


