import React, { useEffect, useState } from 'react';

export default function Lessons({ api }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.listLessons().then((d) => {
      setItems(d);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading lessons…</p>;

  return (
    <div>
      <h3>Lessons</h3>
      {items.map((l) => (
        <div key={l.id} style={{ border: '1px solid #c6f6d5', padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <strong>{l.title}</strong> <em style={{ color: '#2f855a' }}>({l.topic})</em>
          <p>{l.content}</p>
        </div>
      ))}
    </div>
  );
}


