import { Router } from 'express';
import { getDb } from '../lib/db.js';

const router = Router();

// Seed default users if they don't exist
async function seedDefaultUsers() {
  const db = await getDb();
  
  // Check if admin user exists
  const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@example.com');
  if (!adminExists) {
    db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)')
      .run('Admin User', 'admin@example.com', 'admin123', 'admin');
  }
  
  // Check if regular user exists
  const userExists = db.prepare('SELECT id FROM users WHERE email = ?').get('user@example.com');
  if (!userExists) {
    db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)')
      .run('Regular User', 'user@example.com', 'user123', 'user');
  }
}

// Initialize default users on startup
seedDefaultUsers().catch(console.error);

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    const db = await getDb();
    
    // Check if user already exists
    const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create new user (in production, hash the password!)
    const info = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)')
      .run(name, email, password, 'user');

    // Return user data (without password)
    res.status(201).json({
      user: {
        id: info.lastInsertRowid,
        email: email,
        name: name,
      },
      role: 'user',
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: err.message || 'Failed to create account' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const db = await getDb();
    
    // Find user by email
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Return user data (without password)
    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      role: user.role,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: err.message || 'Failed to login' });
  }
});

router.post('/logout', async (_req, res) => {
  // In a real app, you'd invalidate the session/token here
  res.json({ message: 'Logged out successfully' });
});

export default router;

