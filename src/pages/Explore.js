import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Explore.css';

const Explore = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, users, setUsers, getVeteranCategory } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  if (!currentUser) {
    navigate('/login/veteran');
    return null;
  }

  // Get all users except current user
  const allUsers = users.filter(u => u.id !== currentUser.id);
  const following = currentUser.following || [];

  // Filter users by search term
  const filteredUsers = allUsers.filter(user => {
    const name = `${user.firstName} ${user.lastName}`.toLowerCase();
    const profession = (user.profession || '').toLowerCase();
    return name.includes(searchTerm.toLowerCase()) || 
           profession.includes(searchTerm.toLowerCase());
  });

  const handleFollow = (userId) => {
    const updatedFollowing = [...following, userId];
    setCurrentUser({ ...currentUser, following: updatedFollowing });
    
    // Update users list
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, followers: [...(u.followers || []), currentUser.id] };
      }
      return u;
    });
    setUsers(updatedUsers);
  };

  const handleUnfollow = (userId) => {
    const updatedFollowing = following.filter(id => id !== userId);
    setCurrentUser({ ...currentUser, following: updatedFollowing });
    
    // Update users list
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, followers: (u.followers || []).filter(id => id !== currentUser.id) };
      }
      return u;
    });
    setUsers(updatedUsers);
  };

  return (
    <div className="explore-container">
      <header className="explore-header">
        <div className="header-content">
          <h1>Explore Veterans & Organizations</h1>
          <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
            Back to Dashboard
          </button>
        </div>
      </header>

      <div className="explore-content">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search by name or profession..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="users-grid">
          {filteredUsers.length === 0 ? (
            <div className="no-users">
              <p>No users found. Try a different search term.</p>
            </div>
          ) : (
            filteredUsers.map(user => {
              const category = getVeteranCategory(user.starCount || 0);
              const isFollowing = following.includes(user.id);
              
              return (
                <div key={user.id} className="user-card">
                  <div className="user-avatar-large">
                    {user.firstName?.[0]}{user.lastName?.[0]}
                  </div>
                  <h3>{user.firstName} {user.lastName}</h3>
                  <p className="user-profession">{user.profession || 'Veteran'}</p>
                  <p className="user-category">{category}</p>
                  <div className="user-stats">
                    <div className="stat">
                      <span className="stat-number">{user.starCount || 0}</span>
                      <span className="stat-label">Stars</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">{user.followers?.length || 0}</span>
                      <span className="stat-label">Followers</span>
                    </div>
                  </div>
                  {user.hobbies && user.hobbies.length > 0 && (
                    <div className="user-hobbies">
                      {user.hobbies.slice(0, 3).map(hobby => (
                        <span key={hobby} className="hobby-badge">{hobby}</span>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => isFollowing ? handleUnfollow(user.id) : handleFollow(user.id)}
                    className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'} btn-full`}
                  >
                    {isFollowing ? 'Unfollow' : 'Follow'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;

