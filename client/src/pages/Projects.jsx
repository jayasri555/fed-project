import React, { useEffect, useState } from 'react';

export default function Projects({ api }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.listProjects()
      .then((d) => {
        setItems(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load projects');
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading projects…</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (items.length === 0) return <p>No projects available.</p>;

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


