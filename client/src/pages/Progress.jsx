import React, { useEffect, useState } from 'react';

export default function Progress({ api, userName }) {
  const [items, setItems] = useState([]);
  const [goal, setGoal] = useState('Reduce plastic use');
  const [status, setStatus] = useState('planned');
  const [notes, setNotes] = useState('');

  async function load() {
    const data = await api.listProgress(userName);
    setItems(data);
  }

  useEffect(() => {
    load();
  }, [userName]);

  async function add() {
    await api.addProgress({ user_name: userName, goal, status, notes });
    setNotes('');
    await load();
  }

  return (
    <div>
      <h3>My Progress</h3>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Goal" />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="planned">Planned</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
        <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" />
        <button onClick={add} style={{ padding: '6px 10px' }}>Add</button>
      </div>
      {items.map((p) => (
        <div key={p.id} style={{ border: '1px solid #bee3f8', padding: 10, borderRadius: 8, marginBottom: 8 }}>
          <strong>{p.goal}</strong> <em>({p.status})</em>
          {p.notes ? <p style={{ margin: 0 }}>{p.notes}</p> : null}
        </div>
      ))}
    </div>
  );
}


