import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, users, setUsers, getVeteranCategory } = useApp();
  const [formData, setFormData] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    profession: currentUser?.profession || '',
    bio: currentUser?.bio || '',
    location: currentUser?.location || '',
    hobbies: currentUser?.hobbies || [],
  });
  const [newHobby, setNewHobby] = useState('');

  const professions = [
    'Engineer', 'Doctor', 'Teacher', 'Lawyer', 'Business Owner', 'Consultant',
    'IT Professional', 'Nurse', 'Police Officer', 'Firefighter', 'Military Officer',
    'Social Worker', 'Artist', 'Writer', 'Chef', 'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleHobbyAdd = (hobby) => {
    if (!formData.hobbies.includes(hobby)) {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, hobby]
      });
    }
  };

  const handleHobbyRemove = (hobby) => {
    setFormData({
      ...formData,
      hobbies: formData.hobbies.filter(h => h !== hobby)
    });
  };

  const handleCustomHobbyAdd = () => {
    if (newHobby.trim() && !formData.hobbies.includes(newHobby.trim())) {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, newHobby.trim()]
      });
      setNewHobby('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...currentUser,
      ...formData,
      starCount: currentUser?.starCount || 0,
      category: getVeteranCategory(currentUser?.starCount || 0),
      profileComplete: true
    };
    setCurrentUser(updatedUser);
    
    // Update users list
    const updatedUsers = users.map(u => 
      u.id === currentUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);
    
    navigate('/dashboard');
  };

  if (!currentUser) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <p>Please log in to view your profile.</p>
          <button onClick={() => navigate('/login/veteran')} className="btn btn-primary">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const category = getVeteranCategory(currentUser.starCount || 0);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <button 
          onClick={() => navigate('/dashboard')} 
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
        <h2>Create Your Profile</h2>
        
        {currentUser.starCount > 0 && (
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-label">Stars:</span>
              <span className="stat-value">{currentUser.starCount.toLocaleString()}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Category:</span>
              <span className="stat-value category-badge">{category}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Profession</label>
            <select
              name="profession"
              value={formData.profession}
              onChange={handleChange}
              required
            >
              <option value="">Select Profession</option>
              {professions.map(prof => (
                <option key={prof} value={prof}>{prof}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Location</label>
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
            <label>Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="form-group">
            <label>Hobbies</label>
            <div className="hobbies-section">
              <div className="hobbies-list">
                {formData.hobbies.map(hobby => (
                  <span key={hobby} className="hobby-tag">
                    {hobby}
                    <button
                      type="button"
                      onClick={() => handleHobbyRemove(hobby)}
                      className="hobby-remove"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              
              <div className="hobbies-options">
                <p>Add from list:</p>
                <div className="hobby-buttons">
                  {['Sports', 'Music', 'Reading', 'Cooking', 'Traveling', 'Photography',
                    'Gardening', 'Fishing', 'Hiking', 'Volunteering', 'Art', 'Writing']
                    .filter(h => !formData.hobbies.includes(h))
                    .map(hobby => (
                      <button
                        key={hobby}
                        type="button"
                        onClick={() => handleHobbyAdd(hobby)}
                        className="hobby-btn"
                      >
                        {hobby}
                      </button>
                    ))}
                </div>
                
                <div className="custom-hobby">
                  <p>Or add custom hobby:</p>
                  <div className="custom-hobby-input">
                    <input
                      type="text"
                      value={newHobby}
                      onChange={(e) => setNewHobby(e.target.value)}
                      placeholder="Enter hobby name"
                    />
                    <button
                      type="button"
                      onClick={handleCustomHobbyAdd}
                      className="btn btn-secondary"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;

