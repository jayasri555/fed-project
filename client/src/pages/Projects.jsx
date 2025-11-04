import React, { useEffect, useState } from 'react';

export default function Projects({ api }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api.listProjects().then(setItems);
  }, []);
  return (
    <div>
      <h3>Projects</h3>
      {items.map((p) => (
        <div key={p.id} style={{ border: '1px solid #feebc8', padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <strong>{p.title}</strong> <em>({p.difficulty})</em>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}


