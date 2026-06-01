import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [userType, setUserType] = useState('veteran');

  return (
    <div className="home-container">
      <header className="home-header">
        <nav className="navbar">
          <div className="nav-left">
            <div className="nav-dropdown">
              <select 
                value={userType} 
                onChange={(e) => setUserType(e.target.value)}
                className="nav-select"
              >
                <option value="veteran">Veteran</option>
                <option value="organization">Organization</option>
              </select>
            </div>
            <div className="nav-brand">
              <h1>Veteran Meet</h1>
            </div>
          </div>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#about">About</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <Link 
                to={`/login/${userType}`}
                className="nav-login"
              >
                Login
              </Link>
            </li>
            <li>
              <Link 
                to={`/signup/${userType}`}
                className="nav-signup"
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className="home-main">
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="hero-title">Welcome to Veteran Meet</h2>
            <p className="hero-subtitle">
              Connect, share, and grow with fellow veterans in your community
            </p>
            <div className="hero-buttons">
              <Link 
                to={`/signup/${userType}`}
                className="btn btn-primary"
              >
                Join Now
              </Link>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <h2 className="section-title">Why Veteran Meet?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🤝</div>
                <h3>Connect</h3>
                <p>Build meaningful connections with veterans who share your experiences and values.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📅</div>
                <h3>Events</h3>
                <p>Discover and attend local events, meetups, and gatherings in your area.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💬</div>
                <h3>Community</h3>
                <p>Join discussions, share stories, and support each other in a safe space.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h3>Resources</h3>
                <p>Access valuable resources, information, and support services tailored for veterans.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of veterans who are already part of our community</p>
            <Link 
              to={`/signup/${userType}`}
              className="btn btn-primary btn-large"
            >
              Sign Up Today
            </Link>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="container">
          <p>&copy; 2024 Veteran Meet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

