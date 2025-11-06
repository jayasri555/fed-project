import React from 'react';

export default function Home({ setRoute }) {
  return (
    <div className="container stack">
      <section className="card" style={{ padding: 20, background: 'linear-gradient(180deg, var(--brand-50), transparent 60%), var(--card)' }}>
        <h1 style={{ marginBottom: 6 }}>Sustainability Platform</h1>
        <p className="muted" style={{ marginBottom: 12 }}>
          Learn renewable energy, waste reduction, and eco‑friendly lifestyle choices.
          Explore interactive lessons, hands‑on projects, curated resources, and track your progress.
        </p>
        <div className="row">
          <a href="#" onClick={(e) => e.preventDefault()} className="btn" style={{ textDecoration: 'none' }}>Get Started</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="btn outline" style={{ textDecoration: 'none', borderColor: 'var(--border)' }}>Browse Content</a>
        </div>
      </section>

      <section className="grid">
        <div 
          className="card" 
          onClick={() => setRoute('lessons')}
          style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h4>Lessons</h4>
          <p className="muted">Bite‑sized modules on energy, waste, and lifestyle.</p>
        </div>
        <div 
          className="card" 
          onClick={() => setRoute('projects')}
          style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h4>Projects</h4>
          <p className="muted">Hands‑on ideas like solar ovens and composting.</p>
        </div>
        <div 
          className="card" 
          onClick={() => setRoute('resources')}
          style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h4>Resources</h4>
          <p className="muted">Curated links to trusted sustainability guides.</p>
        </div>
      </section>
    </div>
  );
}
