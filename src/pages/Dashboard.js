import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, posts, setPosts, events, users, getVeteranCategory } = useApp();
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [postImage, setPostImage] = useState(null);

  if (!currentUser) {
    navigate('/login/veteran');
    return null;
  }

  // Get posts from followed users and own posts
  const followedIds = currentUser.following || [];
  const feedPosts = posts.filter(post => 
    followedIds.includes(post.userId) || post.userId === currentUser.id
  ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Get user info for posts
  const getUserName = (userId) => {
    if (userId === currentUser.id) {
      return `${currentUser.firstName} ${currentUser.lastName}`;
    }
    const user = users.find(u => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : 'Unknown User';
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postContent.trim() && !postImage) return;

    const newPost = {
      id: Date.now().toString(),
      userId: currentUser.id,
      content: postContent,
      image: postImage,
      createdAt: new Date().toISOString(),
      likes: [],
      comments: []
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
    setPostImage(null);
    setShowCreatePost(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPostImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const category = getVeteranCategory(currentUser.starCount || 0);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/')} 
              className="back-button"
              style={{ 
                background: 'transparent', 
                border: 'none', 
                fontSize: '1.2rem', 
                cursor: 'pointer',
                color: '#1a73e8',
                padding: '0.5rem'
              }}
            >
              ← Back
            </button>
            <h1>Veteran Meet</h1>
          </div>
          <nav className="dashboard-nav">
            <button onClick={() => navigate('/events')} className="nav-btn">📅 Events</button>
            <button onClick={() => navigate('/explore')} className="nav-btn">👥 Explore</button>
            <button onClick={() => navigate('/profile')} className="nav-btn">👤 Profile</button>
            <button 
              onClick={() => {
                setCurrentUser(null);
                navigate('/');
              }} 
              className="nav-btn"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <div className="dashboard-content">
        <aside className="dashboard-sidebar">
          <div className="user-card">
            <div className="user-avatar">
              {currentUser.firstName?.[0] || 'V'}{currentUser.lastName?.[0] || 'U'}
            </div>
            <h3>{currentUser.firstName && currentUser.lastName 
              ? `${currentUser.firstName} ${currentUser.lastName}` 
              : 'Veteran User'}</h3>
            <p className="user-category">{category}</p>
            <div className="user-stats">
              <div className="stat">
                <span className="stat-number">{(currentUser.starCount || 0).toLocaleString()}</span>
                <span className="stat-label">⭐ Stars</span>
              </div>
              <div className="stat">
                <span className="stat-number">{followedIds.length}</span>
                <span className="stat-label">👥 Following</span>
              </div>
            </div>
            {!currentUser.profileComplete && (
              <button 
                onClick={() => navigate('/profile')} 
                className="btn btn-primary btn-full"
                style={{ marginTop: '1rem' }}
              >
                Complete Profile
              </button>
            )}
          </div>
          
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <button onClick={() => navigate('/events')} className="quick-action-btn">
              📅 Browse Events
            </button>
            <button onClick={() => navigate('/explore')} className="quick-action-btn">
              👥 Find Veterans
            </button>
            <button onClick={() => navigate('/profile')} className="quick-action-btn">
              ✏️ Edit Profile
            </button>
          </div>
        </aside>

        <main className="dashboard-main">
          <div className="create-post-section">
            <button
              onClick={() => setShowCreatePost(!showCreatePost)}
              className="btn btn-primary btn-full"
            >
              Create Post
            </button>

            {showCreatePost && (
              <form onSubmit={handleCreatePost} className="create-post-form">
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="What's on your mind?"
                  rows="4"
                  className="post-textarea"
                />
                <div className="post-actions">
                  <label className="file-upload-btn">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ display: 'none' }}
                    />
                    📷 Add Image
                  </label>
                  {postImage && (
                    <div className="post-image-preview">
                      <img src={postImage} alt="Preview" />
                      <button
                        type="button"
                        onClick={() => setPostImage(null)}
                        className="remove-image"
                      >
                        ×
                      </button>
                    </div>
                  )}
                  <button type="submit" className="btn btn-primary">
                    Post
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="posts-feed">
            {feedPosts.length === 0 ? (
              <div className="empty-feed">
                <p>No posts yet. Follow some veterans or organizations to see their posts!</p>
                <button onClick={() => navigate('/explore')} className="btn btn-primary">
                  Explore Users
                </button>
              </div>
            ) : (
              feedPosts.map(post => (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                  <div className="post-author">
                    <div className="author-avatar">
                      {getUserName(post.userId)?.[0]}
                    </div>
                    <div>
                      <h4>{getUserName(post.userId)}</h4>
                      <span className="post-time">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  </div>
                  {post.content && <p className="post-content">{post.content}</p>}
                  {post.image && (
                    <div className="post-image">
                      <img src={post.image} alt="Post" />
                    </div>
                  )}
                  <div className="post-footer">
                    <button className="post-action-btn">👍 Like</button>
                    <button className="post-action-btn">💬 Comment</button>
                    <button className="post-action-btn">🔗 Share</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

