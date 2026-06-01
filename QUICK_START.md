# Quick Start Guide - Veteran Meet

## 🚨 FIRST: Install Node.js

**You MUST install Node.js first!**

1. Go to: **https://nodejs.org/**
2. Download **LTS version** (recommended)
3. Install it (click Next, Next, Install)
4. **Restart your computer**
5. Open a NEW terminal/PowerShell

---

## ✅ Verify Node.js is Installed

Open terminal and run:
```bash
node --version
npm --version
```

If you see version numbers → ✅ Good! Continue below.
If you see "not recognized" → ❌ Install Node.js first (see above).

---

## 🚀 Run the Application

### Step 1: Install Dependencies (One-Time)
```bash
npm install
```
Wait for it to finish (2-5 minutes).

### Step 2: Start Backend Server

**Open Terminal 1:**
```bash
npm run server
```

You should see:
```
🚀 Server is running on http://localhost:5000
```

**Keep this terminal open!**

### Step 3: Start Frontend

**Open Terminal 2 (NEW window):**
```bash
npm start
```

Browser will open automatically at `http://localhost:3000`

---

## 🎯 That's It!

- Backend: http://localhost:5000 ✅
- Frontend: http://localhost:3000 ✅

**Test it:**
1. Click "Login" on home page
2. Click "Sign In" button (no need to fill fields)
3. You should see the dashboard!

---

## ❌ Troubleshooting

### "npm is not recognized"
→ Install Node.js from https://nodejs.org/ and restart computer

### "Cannot find module"
→ Run `npm install` again

### "Port already in use"
→ Close other programs or restart computer

### Still not working?
→ See `COMPLETE_SETUP_GUIDE.md` for detailed help

---

## 📝 Commands Summary

```bash
# Install dependencies (one-time)
npm install

# Start backend (Terminal 1)
npm run server

# Start frontend (Terminal 2)
npm start
```

**Remember:** Keep both terminals open while using the app!
