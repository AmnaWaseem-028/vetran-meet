import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Events.css';

const Events = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, events, setEvents, hobbies, users, setUsers, getVeteranCategory } = useApp();
  
  // Check if user is organization or veteran
  const isOrganization = currentUser?.userType === 'organization';
  const isVeteran = currentUser?.userType === 'veteran';
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [filterHobby, setFilterHobby] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    hobby: '',
    starPoints: 0
  });

  if (!currentUser) {
    navigate('/login/veteran');
    return null;
  }

  // Redirect organizations to their dashboard
  if (isOrganization) {
    if (currentUser.profileComplete) {
      navigate('/organization/dashboard');
    } else {
      navigate('/organization/profile');
    }
    return null;
  }

  const userHobbies = currentUser.hobbies || [];
  const allHobbies = [...new Set([...hobbies, ...userHobbies])];

  // Filter events
  let filteredEvents = events;
  if (filterHobby) {
    filteredEvents = filteredEvents.filter(e => e.hobby === filterHobby);
  }
  if (filterLocation) {
    filteredEvents = filteredEvents.filter(e => 
      e.location.toLowerCase().includes(filterLocation.toLowerCase())
    );
  }

  // Filter by user hobbies if no filter selected (only for veterans)
  if (isVeteran && !filterHobby && userHobbies.length > 0) {
    filteredEvents = filteredEvents.filter(e => userHobbies.includes(e.hobby));
  }
  
  // If no filter and no user hobbies, show all events for veterans
  if (isVeteran && !filterHobby && userHobbies.length === 0) {
    // Show all events
  }

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (eventForm.starPoints > 5000) {
      alert('Event cannot have more than 5000 stars');
      return;
    }

    const creatorName = currentUser.organizationName || 
      `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || 
      'Unknown';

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
      creatorName: creatorName,
      creatorType: currentUser.userType,
      interested: [],
      attendees: [],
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
  };

  const handleMarkInterested = (eventId) => {
    const updatedEvents = events.map(event => {
      if (event.id === eventId) {
        const interested = event.interested || [];
        if (!interested.includes(currentUser.id)) {
          return { ...event, interested: [...interested, currentUser.id] };
        }
      }
      return event;
    });
    setEvents(updatedEvents);
  };

  const handleInviteFollowers = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    // For organizations: invite veterans with matching hobby
    if (currentUser.userType === 'organization') {
      const matchingVeterans = users.filter(user => 
        user.userType === 'veteran' && 
        user.hobbies && 
        user.hobbies.includes(event.hobby)
      );

      if (matchingVeterans.length === 0) {
        alert(`No veterans found with hobby: ${event.hobby}`);
        return;
      }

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
    } else {
      // For veterans: invite their followers
      const following = currentUser.following || [];
      if (following.length === 0) {
        alert('You need to follow some users first to invite them!');
        return;
      }

      alert(`Invitations sent to ${following.length} followers!`);
      
      const updatedEvents = events.map(e => {
        if (e.id === eventId) {
          return { 
            ...e, 
            invitations: [...(e.invitations || []), ...following.filter(id => !e.invitations?.includes(id))]
          };
        }
        return e;
      });
      setEvents(updatedEvents);
    }
  };

  const handleAttendEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const attendees = event.attendees || [];
    if (attendees.includes(currentUser.id)) {
      alert('You are already attending this event!');
      return;
    }

    // Add stars to user
    const newStarCount = (currentUser.starCount || 0) + event.starPoints;
    const updatedUser = {
      ...currentUser,
      starCount: newStarCount,
      category: getVeteranCategory(newStarCount)
    };
    setCurrentUser(updatedUser);

    // Update users list
    const updatedUsers = users.map(u => 
      u.id === currentUser.id ? updatedUser : u
    );
    setUsers(updatedUsers);

    // Update event attendees
    const updatedEvents = events.map(e => {
      if (e.id === eventId) {
        return { ...e, attendees: [...attendees, currentUser.id] };
      }
      return e;
    });
    setEvents(updatedEvents);

    alert(`You've earned ${event.starPoints} stars! Total: ${newStarCount}`);
  };

  return (
    <div className="events-container">
      <header className="events-header">
        <div className="header-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/dashboard')} 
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
            <h1>Community Service Events</h1>
          </div>
          <div className="header-actions">
            {isVeteran && (
              <button
                onClick={() => setShowCreateEvent(!showCreateEvent)}
                className="btn btn-primary"
              >
                Create Event
              </button>
            )}
            <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
              Dashboard
            </button>
          </div>
        </div>
      </header>

      <div className="events-content">
        <aside className="events-filters">
          <h3>Filters</h3>
          <div className="filter-group">
            <label>Filter by Hobby</label>
            <select
              value={filterHobby}
              onChange={(e) => setFilterHobby(e.target.value)}
            >
              <option value="">All Hobbies</option>
              {allHobbies.map(hobby => (
                <option key={hobby} value={hobby}>{hobby}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Filter by Location</label>
            <input
              type="text"
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              placeholder="Enter city"
            />
          </div>
        </aside>

        <main className="events-main">
          {showCreateEvent && (
            <div className="create-event-card">
              <h2>Create New Event</h2>
              <form onSubmit={handleCreateEvent} className="event-form">
                <div className="form-group">
                  <label>Event Title</label>
                  <input
                    type="text"
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={eventForm.description}
                    onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                    rows="4"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Time</label>
                    <input
                      type="time"
                      value={eventForm.time}
                      onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={eventForm.location}
                    onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                    placeholder="City, Address"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Hobby Category</label>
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
                </div>
                <div className="form-group">
                  <label>Star Points (Max 5000)</label>
                  <input
                    type="number"
                    value={eventForm.starPoints}
                    onChange={(e) => setEventForm({ ...eventForm, starPoints: e.target.value })}
                    min="0"
                    max="5000"
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">Create Event</button>
                  <button
                    type="button"
                    onClick={() => setShowCreateEvent(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="events-list">
            <h2>Upcoming Events</h2>
            {filteredEvents.length === 0 ? (
              <div className="no-events">
                <p>No events found. Create one or adjust your filters!</p>
              </div>
            ) : (
              filteredEvents.map(event => (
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
                      <span>{event.starPoints} Stars</span>
                    </div>
                    <div className="event-detail">
                      <span className="detail-icon">👤</span>
                      <span>Created by {event.creatorName} {event.creatorType === 'organization' ? '(Organization)' : '(Veteran)'}</span>
                    </div>
                  </div>
                  <div className="event-stats">
                    <span>👥 {event.interested?.length || 0} Interested</span>
                    <span>✅ {event.attendees?.length || 0} Attending</span>
                    {event.invitations && event.invitations.length > 0 && (
                      <span>📧 {event.invitations.length} Invited</span>
                    )}
                  </div>
                  <div className="event-actions">
                    {isVeteran && (
                      <button
                        onClick={() => handleMarkInterested(event.id)}
                        className="btn btn-secondary"
                      >
                        {event.interested?.includes(currentUser.id) ? 'Interested ✓' : 'Mark as Interested'}
                      </button>
                    )}
                    {event.creatorId === currentUser.id && (
                      <button
                        onClick={() => handleInviteFollowers(event.id)}
                        className="btn btn-secondary"
                      >
                        📧 Invite {event.creatorType === 'organization' ? 'Veterans' : 'Followers'}
                      </button>
                    )}
                    {isVeteran && (
                      <button
                        onClick={() => handleAttendEvent(event.id)}
                        className="btn btn-primary"
                      >
                        Attend Event
                      </button>
                    )}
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

export default Events;

