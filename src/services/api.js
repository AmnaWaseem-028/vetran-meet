// API Service for making backend calls
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to make API calls
const apiCall = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// ==================== AUTHENTICATION APIs ====================

export const authAPI = {
  // Veteran Signup
  veteranSignup: async (firstName, lastName, email, password) => {
    return apiCall('/auth/veteran/signup', {
      method: 'POST',
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
  },

  // Organization Signup
  organizationSignup: async (organizationName, email, password) => {
    return apiCall('/auth/organization/signup', {
      method: 'POST',
      body: JSON.stringify({ organizationName, email, password }),
    });
  },

  // Veteran Login
  veteranLogin: async (email, password) => {
    return apiCall('/auth/veteran/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Organization Login
  organizationLogin: async (email, password) => {
    return apiCall('/auth/organization/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Get current user
  getCurrentUser: async () => {
    return apiCall('/auth/me');
  },
};

// ==================== USER APIs ====================

export const userAPI = {
  // Get user by ID
  getUser: async (userId) => {
    return apiCall(`/users/${userId}`);
  },

  // Get all users
  getAllUsers: async () => {
    return apiCall('/users');
  },

  // Update user profile
  updateUser: async (userId, userData) => {
    return apiCall(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
};

// ==================== POST APIs ====================

export const postAPI = {
  // Create post
  createPost: async (content, image = null) => {
    return apiCall('/posts', {
      method: 'POST',
      body: JSON.stringify({ content, image }),
    });
  },

  // Get all posts
  getAllPosts: async () => {
    return apiCall('/posts');
  },

  // Get posts by user
  getUserPosts: async (userId) => {
    return apiCall(`/posts/user/${userId}`);
  },
};

// ==================== EVENT APIs ====================

export const eventAPI = {
  // Create event
  createEvent: async (eventData) => {
    return apiCall('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  },

  // Get all events
  getAllEvents: async (filters = {}) => {
    const queryParams = new URLSearchParams();
    if (filters.hobby) queryParams.append('hobby', filters.hobby);
    if (filters.location) queryParams.append('location', filters.location);
    
    const queryString = queryParams.toString();
    return apiCall(`/events${queryString ? `?${queryString}` : ''}`);
  },

  // Get event by ID
  getEvent: async (eventId) => {
    return apiCall(`/events/${eventId}`);
  },

  // Mark event as interested
  markInterested: async (eventId) => {
    return apiCall(`/events/${eventId}/interested`, {
      method: 'POST',
    });
  },

  // Attend event
  attendEvent: async (eventId) => {
    return apiCall(`/events/${eventId}/attend`, {
      method: 'POST',
    });
  },

  // Update event
  updateEvent: async (eventId, eventData) => {
    return apiCall(`/events/${eventId}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  },
};

// ==================== FOLLOW APIs ====================

export const followAPI = {
  // Follow user
  followUser: async (userId) => {
    return apiCall(`/users/${userId}/follow`, {
      method: 'POST',
    });
  },

  // Unfollow user
  unfollowUser: async (userId) => {
    return apiCall(`/users/${userId}/unfollow`, {
      method: 'POST',
    });
  },
};

// Health check
export const healthCheck = async () => {
  return apiCall('/health');
};

