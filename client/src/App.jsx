import React, { useEffect, useMemo, useState } from 'react';
import { Nav } from './components/Nav.jsx';
import Home from './pages/Home.jsx';
import Lessons from './pages/Lessons.jsx';
import Projects from './pages/Projects.jsx';
import Resources from './pages/Resources.jsx';
import Progress from './pages/Progress.jsx';
import Admin from './pages/Admin.jsx';
import { api } from './api.js';

export default function App() {
  const [route, setRoute] = useState('home');
  const [role, setRole] = useState(localStorage.getItem('role') || 'user');
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'student');

  useEffect(() => { localStorage.setItem('role', role); }, [role]);
  useEffect(() => { localStorage.setItem('userName', userName); }, [userName]);

  const ctx = useMemo(() => ({ role, setRole, userName, setUserName }), [role, userName]);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 980, margin: '0 auto', padding: 16 }}>
      <Nav route={route} setRoute={setRoute} ctx={ctx} />
      {route === 'home' && <Home />}
      {route === 'lessons' && <Lessons api={api(role)} />}
      {route === 'projects' && <Projects api={api(role)} />}
      {route === 'resources' && <Resources api={api(role)} />}
      {route === 'progress' && <Progress api={api(role)} userName={userName} />}
      {route === 'admin' && role === 'admin' && <Admin api={api(role)} />}
      {route === 'admin' && role !== 'admin' && <p>Admin access required.</p>}
    </div>
  );
}


