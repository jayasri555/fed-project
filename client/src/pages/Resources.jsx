import React, { useEffect, useState } from 'react';

export default function Resources({ api }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api.listResources().then(setItems);
  }, []);
  return (
    <div>
      <h3>Resources</h3>
      <ul>
        {items.map((r) => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            <a href={r.url} target="_blank" rel="noreferrer">{r.title}</a> <em>({r.category})</em>
          </li>
        ))}
      </ul>
    </div>
  );
}


