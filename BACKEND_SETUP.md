# Backend Setup Instructions

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- express (backend server)
- cors (cross-origin resource sharing)
- body-parser (request body parsing)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)

### Step 2: Start the Backend Server

```bash
npm run server
```

The server will start on `http://localhost:5000`

### Step 3: Start the Frontend (in a new terminal)

```bash
npm start
```

The React app will start on `http://localhost:3000`

### Step 4: Run Both Together (Optional)

```bash
npm install -g concurrently
npm run dev
```

This will run both the backend and frontend simultaneously.

---

## 📡 API Endpoints

### Authentication

#### Veteran Signup
```
POST /api/auth/veteran/signup
Body: { firstName, lastName, email, password }
Response: { success, user, token }
```

#### Organization Signup
```
POST /api/auth/organization/signup
Body: { organizationName, email, password }
Response: { success, user, token }
```

#### Veteran Login
```
POST /api/auth/veteran/login
Body: { email, password }
Response: { success, user, token }
```

#### Organization Login
```
POST /api/auth/organization/login
Body: { email, password }
Response: { success, user, token }
```

#### Get Current User
```
GET /api/auth/me
Headers: { Authorization: "Bearer <token>" }
Response: { success, user }
```

### Users

#### Get All Users
```
GET /api/users
Headers: { Authorization: "Bearer <token>" }
Response: { success, users }
```

#### Get User by ID
```
GET /api/users/:id
Headers: { Authorization: "Bearer <token>" }
Response: { success, user }
```

#### Update User
```
PUT /api/users/:id
Headers: { Authorization: "Bearer <token>" }
Body: { ...userData }
Response: { success, user }
```

### Posts

#### Create Post
```
POST /api/posts
Headers: { Authorization: "Bearer <token>" }
Body: { content, image }
Response: { success, post }
```

#### Get All Posts
```
GET /api/posts
Headers: { Authorization: "Bearer <token>" }
Response: { success, posts }
```

#### Get User Posts
```
GET /api/posts/user/:userId
Headers: { Authorization: "Bearer <token>" }
Response: { success, posts }
```

### Events

#### Create Event
```
POST /api/events
Headers: { Authorization: "Bearer <token>" }
Body: { title, description, date, time, location, hobby, starPoints }
Response: { success, event }
```

#### Get All Events
```
GET /api/events?hobby=Sports&location=New York
Headers: { Authorization: "Bearer <token>" }
Response: { success, events }
```

#### Mark Event as Interested
```
POST /api/events/:id/interested
Headers: { Authorization: "Bearer <token>" }
Response: { success, event }
```

#### Attend Event
```
POST /api/events/:id/attend
Headers: { Authorization: "Bearer <token>" }
Response: { success, event }
```

### Follow

#### Follow User
```
POST /api/users/:id/follow
Headers: { Authorization: "Bearer <token>" }
Response: { success }
```

#### Unfollow User
```
POST /api/users/:id/unfollow
Headers: { Authorization: "Bearer <token>" }
Response: { success }
```

---

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-token>
```

Tokens are automatically stored in localStorage after login/signup.

---

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

**⚠️ Important:** Change the JWT_SECRET in production!

---

## 🗄️ Database

Currently using in-memory storage. For production, replace with:
- MongoDB
- PostgreSQL
- MySQL
- Or any other database

Update the data storage in `server.js` to use your database.

---

## 🧪 Testing the API

### Using curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Veteran Signup
curl -X POST http://localhost:5000/api/auth/veteran/signup \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","password":"password123"}'

# Veteran Login
curl -X POST http://localhost:5000/api/auth/veteran/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Using Postman:

1. Import the collection (if available)
2. Set base URL: `http://localhost:5000/api`
3. For protected routes, add token in Headers:
   - Key: `Authorization`
   - Value: `Bearer <your-token>`

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process or change PORT in .env
```

### CORS Errors
- Make sure backend is running on port 5000
- Check that CORS is enabled in server.js
- Verify frontend is making requests to correct URL

### Authentication Errors
- Check that token is being sent in headers
- Verify token hasn't expired (7 days default)
- Ensure JWT_SECRET matches

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

---

## 📚 Next Steps

1. **Add Database**: Replace in-memory storage with real database
2. **Add Validation**: Use libraries like Joi or express-validator
3. **Add File Upload**: For profile pictures and post images
4. **Add Email Service**: For password reset and notifications
5. **Add Rate Limiting**: Prevent abuse
6. **Add Logging**: Use Winston or Morgan
7. **Add Testing**: Jest or Mocha for API tests
8. **Add Documentation**: Swagger/OpenAPI

---

## ✅ Features Implemented

- ✅ User authentication (signup/login)
- ✅ JWT token-based auth
- ✅ Password hashing with bcrypt
- ✅ User management
- ✅ Post creation and retrieval
- ✅ Event creation and management
- ✅ Follow/unfollow functionality
- ✅ Star system for events
- ✅ CORS enabled
- ✅ Error handling

---

## 🎉 Ready to Use!

Your backend is now ready. The frontend will automatically connect to it when you start both servers.

