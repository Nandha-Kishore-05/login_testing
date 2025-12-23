import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import '../styles/Home.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!mobile.trim()) {
      setError('Mobile number is required');
      return;
    }

    if (!/^\d{10,}$/.test(mobile.replace(/\D/g, ''))) {
      setError('Mobile number must be at least 10 digits');
      return;
    }

    try {
      setLoading(true);
      const response = await authAPI.login(mobile);
      
      if (response.data.success) {
        navigate('/success', { state: { user: response.data.user } });
      } else {
        setError(response.data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">🔐</div>
          <h1>Login</h1>
          <p>Enter your mobile number to continue</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              id="mobile"
              type="tel"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                setError('');
              }}
              placeholder="Enter 10+ digit mobile number"
              className="form-input"
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-submit"
          >
            {loading ? '⏳ Logging in...' : '✓ Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>© 2025 All rights reserved</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
