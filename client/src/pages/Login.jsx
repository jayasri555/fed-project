import React, { useState, useEffect } from 'react';

export default function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [serverStatus, setServerStatus] = useState('checking');

  // Check if server is running on mount
  useEffect(() => {
    const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
    fetch(`${BASE}/api/health`)
      .then(() => setServerStatus('online'))
      .catch(() => setServerStatus('offline'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simple validation
      if (!email || !password) {
        setError('Please enter both email and password');
        setLoading(false);
        return;
      }

      // Call the login API
      const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      const response = await fetch(`${BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonErr) {
        setError(`Server error: ${response.status} ${response.statusText}. Make sure the server is running on ${BASE}`);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      // Login successful
      onLogin(data.user, data.role);
    } catch (err) {
      const errorMessage = err.message || 'Network error';
      if (errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
        setError(`Cannot connect to server. Make sure the server is running on http://localhost:4000`);
      } else {
        setError(`Error: ${errorMessage}`);
      }
      setLoading(false);
      console.error('Login error:', err);
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
      }}>
        <h2 style={{
          marginBottom: '8px',
          color: '#2f855a',
          textAlign: 'center'
        }}>
          Welcome Back
        </h2>
        <p style={{
          marginBottom: '24px',
          color: '#666',
          textAlign: 'center',
          fontSize: '14px'
        }}>
          Sign in to your account
        </p>

        {serverStatus === 'offline' && (
          <div style={{
            padding: '12px',
            marginBottom: '16px',
            background: '#fff3cd',
            border: '1px solid #ffc107',
            borderRadius: '6px',
            color: '#856404',
            fontSize: '14px'
          }}>
            <strong>⚠️ Server not connected</strong>
            <div style={{ marginTop: '4px', fontSize: '12px' }}>
              Make sure the server is running. Open a terminal in the <code>server</code> folder and run: <code>npm start</code>
            </div>
          </div>
        )}

        {error && (
          <div style={{
            padding: '12px',
            marginBottom: '16px',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '6px',
            color: '#c33',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              color: '#333',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              disabled={loading}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              marginBottom: '6px',
              color: '#333',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              background: loading ? '#ccc' : '#2f855a',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.background = '#276749';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.background = '#2f855a';
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{
          marginTop: '24px',
          textAlign: 'center',
          fontSize: '14px',
          color: '#666'
        }}>
          Don't have an account?{' '}
          <button
            onClick={onSwitchToSignup}
            style={{
              background: 'none',
              border: 'none',
              color: '#2f855a',
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: '14px',
              padding: 0
            }}
          >
            Sign up
          </button>
        </div>

        <div style={{
          marginTop: '16px',
          padding: '16px',
          background: '#f0f9f4',
          borderRadius: '6px',
          fontSize: '12px',
          color: '#2f855a'
        }}>
          <strong>Demo Credentials:</strong>
          <div style={{ marginTop: '8px' }}>
            <div>Admin: admin@example.com / admin123</div>
            <div>User: user@example.com / user123</div>
          </div>
        </div>
      </div>
    </div>
  );
}

