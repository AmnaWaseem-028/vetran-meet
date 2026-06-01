// Backend Server for Veteran Meet
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory database (replace with real database in production)
let users = [];
let posts = [];
let events = [];

// Helper function to generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
};

// Helper function to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Invalid token' });
  }
};

// ==================== AUTHENTICATION APIs ====================

// Veteran Signup
app.post('/api/auth/veteran/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        error: 'All fields are required' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        success: false, 
        error: 'Password must be at least 6 characters' 
      });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        error: 'Email already registered' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password: hashedPassword,
      userType: 'veteran',
      starCount: 0,
      following: [],
      followers: [],
      hobbies: [],
      profileComplete: false,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate token
    const token = generateToken(newUser.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error during signup' 
    });
  }
});

// Organization Signup
app.post('/api/auth/organization/signup', async (req, res) => {
  try {
    const { organizationName, email, password } = req.body;

    // Validation
    if (!organizationName || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        error: 'All fields are required' 
      });
    }

    if (password.length < 6) {
      return res.status(400).json({ 
        success: false, 
        error: 'Password must be at least 6 characters' 
      });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        error: 'Email already registered' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = {
      id: Date.now().toString(),
      organizationName,
      email,
      password: hashedPassword,
      userType: 'organization',
      profileComplete: false,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate token
    const token = generateToken(newUser.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error during signup' 
    });
  }
});

// Veteran Login
app.post('/api/auth/veteran/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Allow login without credentials (for testing)
    if (!email && !password) {
      const defaultUser = {
        id: Date.now().toString(),
        email: `veteran${Date.now()}@example.com`,
        firstName: '',
        lastName: '',
        userType: 'veteran',
        starCount: 0,
        following: [],
        followers: [],
        hobbies: [],
        profileComplete: false
      };

      users.push(defaultUser);
      const token = generateToken(defaultUser.id);
      const { password: _, ...userWithoutPassword } = defaultUser;

      return res.json({
        success: true,
        user: userWithoutPassword,
        token
      });
    }

    // Find user
    const user = users.find(u => u.email === email && u.userType === 'veteran');
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid email or password' 
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid email or password' 
      });
    }

    // Generate token
    const token = generateToken(user.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error during login' 
    });
  }
});

// Organization Login
app.post('/api/auth/organization/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Allow login without credentials (for testing)
    if (!email && !password) {
      const defaultUser = {
        id: Date.now().toString(),
        email: `org${Date.now()}@example.com`,
        organizationName: '',
        userType: 'organization',
        profileComplete: false
      };

      users.push(defaultUser);
      const token = generateToken(defaultUser.id);
      const { password: _, ...userWithoutPassword } = defaultUser;

      return res.json({
        success: true,
        user: userWithoutPassword,
        token
      });
    }

    // Find user
    const user = users.find(u => u.email === email && u.userType === 'organization');
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid email or password' 
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid email or password' 
      });
    }

    // Generate token
    const token = generateToken(user.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error during login' 
    });
  }
});

// Get current user
app.get('/api/auth/me', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ 
      success: false, 
      error: 'User not found' 
    });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

// ==================== USER APIs ====================

// Get user by ID
app.get('/api/users/:id', verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ 
      success: false, 
      error: 'User not found' 
    });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

// Get all users
app.get('/api/users', verifyToken, (req, res) => {
  const allUsers = users.map(u => {
    const { password: _, ...userWithoutPassword } = u;
    return userWithoutPassword;
  });
  res.json({ success: true, users: allUsers });
});

// Update user profile
app.put('/api/users/:id', verifyToken, (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  
  if (userIndex === -1) {
    return res.status(404).json({ 
      success: false, 
      error: 'User not found' 
    });
  }

  // Update user
  users[userIndex] = {
    ...users[userIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  const { password: _, ...userWithoutPassword } = users[userIndex];
  res.json({ success: true, user: userWithoutPassword });
});

// ==================== POST APIs ====================

// Create post
app.post('/api/posts', verifyToken, (req, res) => {
  const { content, image } = req.body;

  const newPost = {
    id: Date.now().toString(),
    userId: req.userId,
    content,
    image,
    createdAt: new Date().toISOString(),
    likes: [],
    comments: []
  };

  posts.push(newPost);
  res.status(201).json({ success: true, post: newPost });
});

// Get all posts
app.get('/api/posts', verifyToken, (req, res) => {
  res.json({ success: true, posts });
});

// Get posts by user
app.get('/api/posts/user/:userId', verifyToken, (req, res) => {
  const userPosts = posts.filter(p => p.userId === req.params.userId);
  res.json({ success: true, posts: userPosts });
});

// ==================== EVENT APIs ====================

// Create event
app.post('/api/events', verifyToken, (req, res) => {
  const { title, description, date, time, location, hobby, starPoints } = req.body;

  if (starPoints > 5000) {
    return res.status(400).json({ 
      success: false, 
      error: 'Event cannot have more than 5000 stars' 
    });
  }

  const user = users.find(u => u.id === req.userId);
  const creatorName = user?.userType === 'organization' 
    ? user.organizationName 
    : `${user?.firstName} ${user?.lastName}`;

  const newEvent = {
    id: Date.now().toString(),
    title,
    description,
    date,
    time,
    location,
    hobby,
    starPoints: parseInt(starPoints),
    creatorId: req.userId,
    creatorName,
    creatorType: user?.userType || 'veteran',
    interested: [],
    attendees: [],
    invitations: [],
    createdAt: new Date().toISOString()
  };

  events.push(newEvent);
  res.status(201).json({ success: true, event: newEvent });
});

// Get all events
app.get('/api/events', verifyToken, (req, res) => {
  const { hobby, location } = req.query;
  
  let filteredEvents = events;

  if (hobby) {
    filteredEvents = filteredEvents.filter(e => e.hobby === hobby);
  }

  if (location) {
    filteredEvents = filteredEvents.filter(e => 
      e.location?.toLowerCase().includes(location.toLowerCase())
    );
  }

  res.json({ success: true, events: filteredEvents });
});

// Get event by ID
app.get('/api/events/:id', verifyToken, (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ 
      success: false, 
      error: 'Event not found' 
    });
  }
  res.json({ success: true, event });
});

// Mark event as interested
app.post('/api/events/:id/interested', verifyToken, (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ 
      success: false, 
      error: 'Event not found' 
    });
  }

  if (!event.interested.includes(req.userId)) {
    event.interested.push(req.userId);
  }

  res.json({ success: true, event });
});

// Attend event
app.post('/api/events/:id/attend', verifyToken, (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) {
    return res.status(404).json({ 
      success: false, 
      error: 'Event not found' 
    });
  }

  if (!event.attendees.includes(req.userId)) {
    event.attendees.push(req.userId);
    
    // Add stars to user
    const user = users.find(u => u.id === req.userId);
    if (user && user.userType === 'veteran') {
      user.starCount = (user.starCount || 0) + event.starPoints;
    }
  }

  res.json({ success: true, event });
});

// Update event
app.put('/api/events/:id', verifyToken, (req, res) => {
  const eventIndex = events.findIndex(e => e.id === req.params.id);
  
  if (eventIndex === -1) {
    return res.status(404).json({ 
      success: false, 
      error: 'Event not found' 
    });
  }

  events[eventIndex] = {
    ...events[eventIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  res.json({ success: true, event: events[eventIndex] });
});

// ==================== FOLLOW APIs ====================

// Follow user
app.post('/api/users/:id/follow', verifyToken, (req, res) => {
  const currentUser = users.find(u => u.id === req.userId);
  const targetUser = users.find(u => u.id === req.params.id);

  if (!currentUser || !targetUser) {
    return res.status(404).json({ 
      success: false, 
      error: 'User not found' 
    });
  }

  if (!currentUser.following.includes(req.params.id)) {
    currentUser.following.push(req.params.id);
  }

  if (!targetUser.followers.includes(req.userId)) {
    targetUser.followers.push(req.userId);
  }

  res.json({ success: true });
});

// Unfollow user
app.post('/api/users/:id/unfollow', verifyToken, (req, res) => {
  const currentUser = users.find(u => u.id === req.userId);
  const targetUser = users.find(u => u.id === req.params.id);

  if (!currentUser || !targetUser) {
    return res.status(404).json({ 
      success: false, 
      error: 'User not found' 
    });
  }

  currentUser.following = currentUser.following.filter(id => id !== req.params.id);
  targetUser.followers = targetUser.followers.filter(id => id !== req.userId);

  res.json({ success: true });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
});

