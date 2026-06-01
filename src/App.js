import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import './App.css';
import Home from './pages/Home';
import VeteranLogin from './pages/VeteranLogin';
import OrganizationLogin from './pages/OrganizationLogin';
import VeteranSignup from './pages/VeteranSignup';
import OrganizationSignup from './pages/OrganizationSignup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Events from './pages/Events';
import Explore from './pages/Explore';
import OrganizationDashboard from './pages/OrganizationDashboard';
import OrganizationProfile from './pages/OrganizationProfile';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login/veteran" element={<VeteranLogin />} />
            <Route path="/login/organization" element={<OrganizationLogin />} />
            <Route path="/signup/veteran" element={<VeteranSignup />} />
            <Route path="/signup/organization" element={<OrganizationSignup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/events" element={<Events />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/organization/dashboard" element={<OrganizationDashboard />} />
            <Route path="/organization/profile" element={<OrganizationProfile />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;

