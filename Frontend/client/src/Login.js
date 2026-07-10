import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');


  const validateForm = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return false;
    }
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!validateForm()) return;

    try {
      const response = await axios.post('http://localhost:5000/api/register', { email, password });
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!validateForm()) return;

    try {
      const response = await axios.post('http://localhost:5000/api/login', { email, password });
      
      localStorage.setItem('token', response.data.token);
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ maxWidth: '350px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Auth Interface</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button onClick={handleLogin} style={{ flex: 1, padding: '10px' }}>Login</button>
        <button onClick={handleRegister} style={{ flex: 1, padding: '10px', backgroundColor: '#e0e0e0' }}>Register</button>
      </div>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default Login;
