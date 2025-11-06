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
      {ctx.role === 'admin' && <Link id="admin">Admin</Link>}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ color: '#666', fontSize: '14px' }}>
          {ctx.userName} {ctx.role === 'admin' && <span style={{ color: '#2f855a' }}>(Admin)</span>}
        </span>
        <button
          onClick={ctx.handleLogout}
          style={{
            padding: '6px 12px',
            background: '#e53e3e',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: '14px'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#c53030'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#e53e3e'}
        >
          Logout
        </button>
      </div>
    </div>
  );
}


