import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './OrganizationProfile.css';

const OrganizationProfile = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, users, setUsers } = useApp();
  const [formData, setFormData] = useState({
    organizationName: currentUser?.organizationName || '',
    organizationType: currentUser?.organizationType || '',
    description: currentUser?.description || '',
    location: currentUser?.location || '',
    contactEmail: currentUser?.contactEmail || currentUser?.email || '',
    website: currentUser?.website || '',
  });

  const organizationTypes = [
    'NGO',
    'Educational Institution',
    'Community Organization',
    'Non-Profit',
    'Government Agency',
    'Corporate Social Responsibility',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...currentUser,
      ...formData,
      profileComplete: true
    };
    setCurrentUser(updatedUser);
    
    // Update users list
    const updatedUsers = users.map(u => 
      u.id === currentUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);
    
    navigate('/organization/dashboard');
  };

  if (!currentUser || currentUser.userType !== 'organization') {
    return (
      <div className="org-profile-container">
        <div className="org-profile-card">
          <p>Please log in as an organization to view this page.</p>
          <button onClick={() => navigate('/login/organization')} className="btn btn-primary">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="org-profile-container">
      <div className="org-profile-card">
        <button 
          onClick={() => navigate('/organization/dashboard')} 
          className="back-button"
          style={{ 
            background: 'transparent', 
            border: 'none', 
            fontSize: '1rem', 
            cursor: 'pointer',
            color: '#1a73e8',
            padding: '0.5rem 0',
            marginBottom: '1rem',
            textAlign: 'left'
          }}
        >
          ← Back to Dashboard
        </button>
        <h2>Create Organization Profile</h2>
        <p className="subtitle">Set up your organization profile to start creating community service events</p>

        <form onSubmit={handleSubmit} className="org-profile-form">
          <div className="form-group">
            <label>Organization Name *</label>
            <input
              type="text"
              name="organizationName"
              value={formData.organizationName}
              onChange={handleChange}
              placeholder="Enter organization name"
              required
            />
          </div>

          <div className="form-group">
            <label>Organization Type *</label>
            <select
              name="organizationType"
              value={formData.organizationType}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              {organizationTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about your organization and its mission..."
            />
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City, State"
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Email *</label>
            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              placeholder="contact@organization.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Website</label>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://www.organization.com"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrganizationProfile;

