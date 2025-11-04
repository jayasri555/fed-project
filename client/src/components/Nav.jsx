import React from 'react';

export function Nav({ route, setRoute, ctx }) {
  const Link = ({ id, children }) => (
    <button
      onClick={() => setRoute(id)}
      style={{
        padding: '8px 12px',
        marginRight: 8,
        background: route === id ? '#2f855a' : '#e6fffa',
        color: route === id ? 'white' : '#234e52',
        border: '1px solid #2f855a',
        borderRadius: 6,
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 8, flexWrap: 'wrap' }}>
      <h2 style={{ marginRight: 16 }}>Sustainable Living</h2>
      <Link id="home">Home</Link>
      <Link id="lessons">Lessons</Link>
      <Link id="projects">Projects</Link>
      <Link id="resources">Resources</Link>
      <Link id="progress">Progress</Link>
      <Link id="admin">Admin</Link>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <label>
          Name:
          <input
            style={{ marginLeft: 6 }}
            value={ctx.userName}
            onChange={(e) => ctx.setUserName(e.target.value)}
          />
        </label>
        <label>
          Role:
          <select
            style={{ marginLeft: 6 }}
            value={ctx.role}
            onChange={(e) => ctx.setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </div>
    </div>
  );
}


