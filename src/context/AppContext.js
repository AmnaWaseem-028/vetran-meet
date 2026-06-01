import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [hobbies, setHobbies] = useState([
    'Sports', 'Music', 'Reading', 'Cooking', 'Traveling', 'Photography',
    'Gardening', 'Fishing', 'Hiking', 'Volunteering', 'Art', 'Writing'
  ]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedPosts = localStorage.getItem('posts');
    const savedEvents = localStorage.getItem('events');
    const savedUsers = localStorage.getItem('users');

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedPosts) setPosts(JSON.parse(savedPosts));
    if (savedEvents) setEvents(JSON.parse(savedEvents));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  // Star categories
  const getVeteranCategory = (starCount) => {
    if (starCount >= 100000) return 'Eternal Sage';
    if (starCount >= 70000) return 'Platinum Veteran';
    if (starCount >= 65000) return 'Sapphire Veteran';
    if (starCount >= 60000) return 'Diamond Veteran';
    if (starCount >= 50000) return 'Golden Veteran';
    if (starCount >= 40000) return 'Ruby Veteran';
    if (starCount >= 25000) return 'Silver Veteran';
    return 'Veteran';
  };

  const value = {
    currentUser,
    setCurrentUser,
    posts,
    setPosts,
    events,
    setEvents,
    users,
    setUsers,
    hobbies,
    setHobbies,
    getVeteranCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

