# Veteran Meet - Backend API

## 🎯 Complete Backend Implementation

This document provides a complete overview of the backend implementation for the Veteran Meet application.

---

## 📦 What's Included

### ✅ Backend Server (`server.js`)
- Express.js server with RESTful API
- JWT authentication
- Password hashing with bcrypt
- CORS enabled
- Error handling

### ✅ API Service (`src/services/api.js`)
- Centralized API calls
- Token management
- Error handling
- Ready-to-use functions

### ✅ Updated Frontend Components
- All login/signup pages use API calls
- Token-based authentication
- Automatic token storage
- Error handling

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Backend Server
```bash
npm run server
```
Server runs on: `http://localhost:5000`

### 3. Start Frontend (in new terminal)
```bash
npm start
```
Frontend runs on: `http://localhost:3000`

---

## 📡 API Endpoints Summary

### Authentication
- `POST /api/auth/veteran/signup` - Veteran registration
- `POST /api/auth/organization/signup` - Organization registration
- `POST /api/auth/veteran/login` - Veteran login
- `POST /api/auth/organization/login` - Organization login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts` - Get all posts
- `GET /api/posts/user/:userId` - Get user posts

### Events
- `POST /api/events` - Create event
- `GET /api/events` - Get all events (with filters)
- `POST /api/events/:id/interested` - Mark interested
- `POST /api/events/:id/attend` - Attend event

### Follow
- `POST /api/users/:id/follow` - Follow user
- `POST /api/users/:id/unfollow` - Unfollow user

---

## 🔐 Authentication Flow

1. User signs up/logs in
2. Server returns JWT token
3. Token stored in localStorage
4. All API calls include token in headers
5. Server validates token on protected routes

---

## 📝 Features

### ✅ Implemented
- User authentication (signup/login)
- JWT token generation and validation
- Password hashing
- User management
- Post creation
- Event management
- Follow/unfollow system
- Star system
- CORS support
- Error handling

### 🔄 Frontend Integration
- All React components updated
- demo.html updated with API calls
- Automatic token management
- Error messages displayed
- Loading states

---

## 🎨 All Pages Have Back Buttons

✅ Verified - All pages include back buttons:
- Login pages → Back to Home
- Signup pages → Back to Home
- Dashboard pages → Back to Home
- Events page → Back to Dashboard
- Explore page → Back to Dashboard
- Profile pages → Back to Dashboard

---

## 🧪 Testing

### Test Login (No credentials needed)
```bash
# Just click login button - works without filling fields
```

### Test Signup
1. Fill in required fields
2. Submit form
3. Check response in browser console
4. Verify token stored in localStorage

### Test API Directly
```bash
# Health check
curl http://localhost:5000/api/health

# Veteran login (empty credentials work)
curl -X POST http://localhost:5000/api/auth/veteran/login \
  -H "Content-Type: application/json" \
  -d '{"email":"","password":""}'
```

---

## 🐛 Troubleshooting

### Backend not starting?
- Check if port 5000 is available
- Verify all dependencies installed: `npm install`
- Check for errors in terminal

### API calls failing?
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify API URL in `src/services/api.js`

### Authentication not working?
- Check token in localStorage
- Verify token in request headers
- Check server logs for errors

---

## 📚 Documentation

- **BACKEND_SETUP.md** - Detailed setup instructions
- **This file** - Overview and quick reference
- **Code comments** - Inline documentation

---

## 🎉 Ready to Use!

Your backend is fully functional with:
- ✅ Complete API endpoints
- ✅ Authentication system
- ✅ All frontend integration
- ✅ Error handling
- ✅ Token management

Start the server and begin using the application!

