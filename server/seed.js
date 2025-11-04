import { getDb } from './lib/db.js';

async function seed() {
  const db = await getDb();

  const lessonStmt = db.prepare(
    'INSERT INTO lessons (title, content, topic) VALUES (?, ?, ?)'
  );
  const projectStmt = db.prepare(
    'INSERT INTO projects (title, description, difficulty) VALUES (?, ?, ?)'
  );
  const resourceStmt = db.prepare(
    'INSERT INTO resources (title, url, category) VALUES (?, ?, ?)'
  );

  const lessons = [
    ['Intro to Renewable Energy', 'Basics of solar, wind, hydro.', 'renewable'],
    ['Waste Reduction 101', 'Reduce, Reuse, Recycle strategies.', 'waste'],
    ['Eco-friendly Lifestyle', 'Daily choices for sustainability.', 'lifestyle']
  ];
  const projects = [
    ['Build a Solar Oven', 'Create a simple solar oven from cardboard.', 'easy'],
    ['Home Composting', 'Set up and monitor a compost bin.', 'medium']
  ];
  const resources = [
    ['Energy Saver Guide', 'https://www.energy.gov/energysaver', 'energy'],
    ['EPA Recycling Basics', 'https://www.epa.gov/recycle', 'waste']
  ];

  db.transaction(() => {
    lessons.forEach((l) => lessonStmt.run(...l));
    projects.forEach((p) => projectStmt.run(...p));
    resources.forEach((r) => resourceStmt.run(...r));
  })();

  console.log('Seeded database.');
}

seed();


