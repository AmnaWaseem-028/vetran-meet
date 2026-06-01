import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { authAPI } from '../services/api';
import './Login.css';

const OrganizationLogin = () => {
  const { setCurrentUser } = useApp();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Call API for login
      const response = await authAPI.organizationLogin(formData.email, formData.password);
      
      if (response.success) {
        // Store token
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        
        // Set current user in context
        setCurrentUser(response.user);
        
        // Redirect based on profile completion
        if (response.user.profileComplete) {
          navigate('/organization/dashboard');
        } else {
          navigate('/organization/profile');
        }
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button onClick={() => navigate('/')} className="back-button">
          ← Back to Home
        </button>
        <div className="login-header">
          <h1>Veteran Meet</h1>
          <h2>Welcome Back, Organization</h2>
          <p>Sign in to your organization account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your organization email (optional)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password (optional)"
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" className="forgot-password">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In as Organization'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/signup/organization" className="link-primary">
              Sign up as Organization
            </Link>
          </p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Are you a veteran?{' '}
            <Link to="/login/veteran" className="link-primary">
              Login as Veteran
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrganizationLogin;

