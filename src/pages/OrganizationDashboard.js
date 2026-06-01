import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './OrganizationDashboard.css';

const OrganizationDashboard = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, events, setEvents, users } = useApp();
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    hobby: '',
    starPoints: 0
  });

  if (!currentUser || currentUser.userType !== 'organization') {
    navigate('/login/organization');
    return null;
  }

  // Get events created by this organization
  const myEvents = events.filter(e => e.creatorId === currentUser.id);

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (eventForm.starPoints > 5000) {
      alert('Event cannot have more than 5000 stars');
      return;
    }

    const newEvent = {
      id: Date.now().toString(),
      title: eventForm.title,
      description: eventForm.description,
      date: eventForm.date,
      time: eventForm.time,
      location: eventForm.location,
      hobby: eventForm.hobby,
      starPoints: parseInt(eventForm.starPoints),
      creatorId: currentUser.id,
      creatorName: currentUser.organizationName,
      creatorType: 'organization',
      interested: [],
      attendees: [],
      invitations: [],
      createdAt: new Date().toISOString()
    };

    setEvents([...events, newEvent]);
    setEventForm({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      hobby: '',
      starPoints: 0
    });
    setShowCreateEvent(false);
    alert('Event created successfully!');
  };

  const handleInviteVeterans = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    // Find veterans with matching hobby
    const matchingVeterans = users.filter(user => 
      user.userType === 'veteran' && 
      user.hobbies && 
      user.hobbies.includes(event.hobby)
    );

    if (matchingVeterans.length === 0) {
      alert(`No veterans found with hobby: ${event.hobby}`);
      return;
    }

    // Update event with invitations
    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        const veteranIds = matchingVeterans.map(v => v.id);
        return { 
          ...e, 
          invitations: [...new Set([...(e.invitations || []), ...veteranIds])]
        };
      }
      return e;
    });
    setEvents(updatedEvents);

    alert(`Invitations sent to ${matchingVeterans.length} veterans with hobby: ${event.hobby}`);
  };

  const allHobbies = [
    'Sports', 'Music', 'Reading', 'Cooking', 'Traveling', 'Photography',
    'Gardening', 'Fishing', 'Hiking', 'Volunteering', 'Art', 'Writing'
  ];

  return (
    <div className="org-dashboard-container">
      <header className="org-dashboard-header">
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
            <h1>Organization Dashboard</h1>
          </div>
          <nav className="org-dashboard-nav">
            <button onClick={() => navigate('/events')} className="nav-btn">View All Events</button>
            <button onClick={() => navigate('/organization/profile')} className="nav-btn">Profile</button>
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

      <div className="org-dashboard-content">
        <aside className="org-dashboard-sidebar">
          <div className="org-card">
            <h3>{currentUser.organizationName || 'Organization'}</h3>
            <p className="org-type">{currentUser.organizationType || 'Organization'}</p>
            <div className="org-stats">
              <div className="stat">
                <span className="stat-number">{myEvents.length}</span>
                <span className="stat-label">Events Created</span>
              </div>
              <div className="stat">
                <span className="stat-number">
                  {myEvents.reduce((sum, e) => sum + (e.interested?.length || 0), 0)}
                </span>
                <span className="stat-label">Total Interested</span>
              </div>
            </div>
            {!currentUser.profileComplete && (
              <button 
                onClick={() => navigate('/organization/profile')} 
                className="btn btn-primary btn-full"
                style={{ marginTop: '1rem' }}
              >
                Complete Profile
              </button>
            )}
          </div>
        </aside>

        <main className="org-dashboard-main">
          <div className="create-event-section">
            <button
              onClick={() => setShowCreateEvent(!showCreateEvent)}
              className="btn btn-primary btn-large"
            >
              {showCreateEvent ? 'Cancel' : '+ Create New Community Service Event'}
            </button>

            {showCreateEvent && (
              <div className="create-event-card">
                <h2>Create Community Service Event</h2>
                <form onSubmit={handleCreateEvent} className="event-form">
                  <div className="form-group">
                    <label>Event Title *</label>
                    <input
                      type="text"
                      value={eventForm.title}
                      onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                      placeholder="e.g., Book Club Meet, Plantation Drive"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description *</label>
                    <textarea
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      rows="4"
                      placeholder="Describe your community service event..."
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Date *</label>
                      <input
                        type="date"
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Time *</label>
                      <input
                        type="time"
                        value={eventForm.time}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Location *</label>
                    <input
                      type="text"
                      value={eventForm.location}
                      onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                      placeholder="City, Address"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Hobby Category *</label>
                    <select
                      value={eventForm.hobby}
                      onChange={(e) => setEventForm({ ...eventForm, hobby: e.target.value })}
                      required
                    >
                      <option value="">Select Hobby</option>
                      {allHobbies.map(hobby => (
                        <option key={hobby} value={hobby}>{hobby}</option>
                      ))}
                    </select>
                    <small>Only veterans with this hobby will be invited</small>
                  </div>
                  <div className="form-group">
                    <label>Star Points (Max 5000) *</label>
                    <input
                      type="number"
                      value={eventForm.starPoints}
                      onChange={(e) => setEventForm({ ...eventForm, starPoints: e.target.value })}
                      min="0"
                      max="5000"
                      required
                    />
                    <small>Note: Star count cannot be edited after creation</small>
                  </div>
                  <button type="submit" className="btn btn-primary btn-full">
                    Create Event
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="my-events-section">
            <h2>My Community Service Events</h2>
            {myEvents.length === 0 ? (
              <div className="no-events">
                <p>You haven't created any events yet. Create your first community service event!</p>
              </div>
            ) : (
              myEvents.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-header">
                    <h3>{event.title}</h3>
                    <span className="event-hobby">{event.hobby}</span>
                  </div>
                  <p className="event-description">{event.description}</p>
                  <div className="event-details">
                    <div className="event-detail">
                      <span className="detail-icon">📅</span>
                      <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                    </div>
                    <div className="event-detail">
                      <span className="detail-icon">📍</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="event-detail">
                      <span className="detail-icon">⭐</span>
                      <span>{event.starPoints} Stars (Fixed)</span>
                    </div>
                  </div>
                  <div className="event-stats">
                    <span>👥 {event.interested?.length || 0} Interested</span>
                    <span>✅ {event.attendees?.length || 0} Attending</span>
                    <span>📧 {event.invitations?.length || 0} Invited</span>
                  </div>
                  <div className="event-actions">
                    <button
                      onClick={() => handleInviteVeterans(event.id)}
                      className="btn btn-primary"
                    >
                      📧 Invite Veterans (with {event.hobby} hobby)
                    </button>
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

export default OrganizationDashboard;

