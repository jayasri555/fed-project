import React, { useEffect, useState } from 'react';

export default function Admin({ api }) {
  const [lessons, setLessons] = useState([]);
  const [projects, setProjects] = useState([]);
  const [resources, setResources] = useState([]);

  async function loadAll() {
    const [l, p, r] = await Promise.all([
      api.listLessons(),
      api.listProjects(),
      api.listResources()
    ]);
    setLessons(l); setProjects(p); setResources(r);
  }

  useEffect(() => { loadAll(); }, []);

  async function addLesson() {
    const title = prompt('Lesson title');
    if (!title) return;
    await api.createLesson({ title, content: 'New lesson content', topic: 'general' });
    await loadAll();
  }
  async function addProject() {
    const title = prompt('Project title');
    if (!title) return;
    await api.createProject({ title, description: 'New project', difficulty: 'easy' });
    await loadAll();
  }
  async function addResource() {
    const title = prompt('Resource title');
    const url = prompt('URL');
    if (!title || !url) return;
    await api.createResource({ title, url, category: 'general' });
    await loadAll();
  }

  return (
    <div>
      <h3>Admin: Manage Content</h3>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <section style={{ flex: 1, minWidth: 260 }}>
          <h4>Lessons <button onClick={addLesson}>+ Add</button></h4>
          <ul>{lessons.map((x) => <li key={x.id}>{x.title}</li>)}</ul>
        </section>
        <section style={{ flex: 1, minWidth: 260 }}>
          <h4>Projects <button onClick={addProject}>+ Add</button></h4>
          <ul>{projects.map((x) => <li key={x.id}>{x.title}</li>)}</ul>
        </section>
        <section style={{ flex: 1, minWidth: 260 }}>
          <h4>Resources <button onClick={addResource}>+ Add</button></h4>
          <ul>{resources.map((x) => <li key={x.id}>{x.title}</li>)}</ul>
        </section>
      </div>
      <p style={{ marginTop: 16, color: '#4a5568' }}>Admin access is controlled by the role selector in the top right. Admin operations send an `X-Role: admin` header to the API.</p>
    </div>
  );
}


