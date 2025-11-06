import React, { useEffect, useMemo, useState } from 'react';
import { Nav } from './components/Nav.jsx';
import Home from './pages/Home.jsx';
import Lessons from './pages/Lessons.jsx';
import Projects from './pages/Projects.jsx';
import Resources from './pages/Resources.jsx';
import Progress from './pages/Progress.jsx';
import Admin from './pages/Admin.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import { api } from './api.js';

export default function App() {
  const [route, setRoute] = useState('home');
  const [authRoute, setAuthRoute] = useState('login'); // 'login' or 'signup'
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );
  const [role, setRole] = useState(localStorage.getItem('role') || 'user');
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'student');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '');

  useEffect(() => {
    localStorage.setItem('isAuthenticated', isAuthenticated.toString());
  }, [isAuthenticated]);
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);
  useEffect(() => {
    localStorage.setItem('userName', userName);
  }, [userName]);
  useEffect(() => {
    localStorage.setItem('userEmail', userEmail);
  }, [userEmail]);

  const handleLogin = (user, userRole) => {
    setRole(userRole);
    setUserName(user.name || user.email);
    setUserEmail(user.email);
    setIsAuthenticated(true);
    setRoute('home');
  };

  const handleSignup = (user, userRole) => {
    setRole(userRole);
    setUserName(user.name || user.email);
    setUserEmail(user.email);
    setIsAuthenticated(true);
    setRoute('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRole('user');
    setUserName('student');
    setUserEmail('');
    setRoute('login');
    api(role).logout().catch(() => {}); // Ignore errors on logout
  };

  const ctx = useMemo(
    () => ({ role, setRole, userName, setUserName, userEmail, isAuthenticated, handleLogout }),
    [role, userName, userEmail, isAuthenticated]
  );

  // Show login/signup page if not authenticated
  if (!isAuthenticated) {
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 980, margin: '0 auto', padding: 16 }}>
        {authRoute === 'login' ? (
          <Login 
            onLogin={handleLogin} 
            onSwitchToSignup={() => setAuthRoute('signup')} 
          />
        ) : (
          <Signup 
            onSignup={handleSignup} 
            onSwitchToLogin={() => setAuthRoute('login')} 
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 980, margin: '0 auto', padding: 16 }}>
      <Nav route={route} setRoute={setRoute} ctx={ctx} />
      {route === 'home' && <Home setRoute={setRoute} />}
      {route === 'lessons' && <Lessons api={api(role)} />}
      {route === 'projects' && <Projects api={api(role)} />}
      {route === 'resources' && <Resources api={api(role)} />}
      {route === 'progress' && <Progress api={api(role)} userName={userName} />}
      {route === 'admin' && role === 'admin' && <Admin api={api(role)} />}
      {route === 'admin' && role !== 'admin' && <p>Admin access required.</p>}
    </div>
  );
}


