# Veteran Meet - Setup Instructions

## ✅ All Features Implemented

### For Veterans:
1. ✅ Profile creation with profession selection
2. ✅ Hobbies management (add/edit from list or custom)
3. ✅ Post creation (text, multimedia, or both)
4. ✅ Follow other veterans and organizations
5. ✅ View posts from followed users
6. ✅ Create community service events
7. ✅ Mark events as "Interested"
8. ✅ View events filtered by hobbies
9. ✅ Location-based event search
10. ✅ Invite followers to events
11. ✅ Star/points system (earn stars by attending events)
12. ✅ Veteran categorization based on star count

### For Organizations:
1. ✅ Organization profile creation (NGO, Educational Institution, etc.)
2. ✅ Create community service events
3. ✅ Set star points (max 5000, fixed at creation)
4. ✅ Invite veterans with matching hobbies
5. ✅ View event statistics

## 🚀 How to Run

### Step 1: Install Node.js
Download and install Node.js from: https://nodejs.org/
- Choose the LTS version
- Restart your terminal/IDE after installation

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📋 User Flow

### Veteran Flow:
1. Go to Home Page → Select "Veteran" from dropdown
2. Click "Login" → Login as Veteran (no fields required)
3. You'll be redirected to Dashboard
4. Complete your Profile (if not done)
5. Start using features:
   - Create Posts
   - Browse Events
   - Explore & Follow Users
   - Attend Events to earn Stars

### Organization Flow:
1. Go to Home Page → Select "Organization" from dropdown
2. Click "Login" → Login as Organization (no fields required)
3. Complete Organization Profile
4. Go to Organization Dashboard
5. Create Community Service Events
6. Invite Veterans with matching hobbies

## 🎯 Key Routes

- `/` - Home page
- `/login/veteran` - Veteran login
- `/login/organization` - Organization login
- `/signup/veteran` - Veteran signup
- `/signup/organization` - Organization signup
- `/dashboard` - Veteran dashboard (main feed)
- `/profile` - Veteran profile creation
- `/events` - Browse and create events
- `/explore` - Find and follow users
- `/organization/dashboard` - Organization dashboard
- `/organization/profile` - Organization profile

## ⚠️ Troubleshooting

If nothing is working:

1. **Check Node.js Installation:**
   ```bash
   node --version
   npm --version
   ```

2. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Check for errors in terminal:**
   - Look for any error messages when running `npm start`

4. **Verify all files exist:**
   - Check that `src/context/AppContext.js` exists
   - Check that all page components exist in `src/pages/`

## 📝 Notes

- All data is stored in localStorage (persists between sessions)
- Login works without filling fields (for testing)
- Star system: Max 5000 stars per event, set at creation only
- Veteran categories update automatically based on star count

