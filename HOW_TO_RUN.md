# How to Run Veteran Meet - Complete Guide

## 🚨 IMPORTANT: You Need Node.js First!

**The error you're seeing means Node.js is NOT installed.**

---

## 📥 STEP 1: Install Node.js (REQUIRED)

### Download and Install:

1. **Go to:** https://nodejs.org/
2. **Click the green "LTS" button** (Long Term Support)
3. **Download will start automatically**
4. **Run the installer:**
   - Double-click the downloaded file
   - Click "Next" → "Next" → "Install"
   - Wait for installation (1-2 minutes)
   - Click "Finish"
5. **RESTART YOUR COMPUTER** (important!)

### Verify Installation:

Open PowerShell/Terminal and type:
```bash
node --version
npm --version
```

**If you see version numbers** → ✅ Good! Continue to Step 2.
**If you see "not recognized"** → ❌ Install Node.js first (see above).

---

## 🚀 STEP 2: Install Project Dependencies

**Open PowerShell/Terminal in the project folder:**

```bash
cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
```

**Install dependencies:**
```bash
npm install
```

**Wait for completion** (2-5 minutes). You'll see:
```
added 1234 packages
```

---

## 🖥️ STEP 3: Start Backend Server

**Open Terminal 1:**

```bash
npm run server
```

**You should see:**
```
🚀 Server is running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**✅ Backend is running!** Keep this terminal open.

---

## 🌐 STEP 4: Start Frontend

**Open Terminal 2 (NEW window):**

```bash
cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
npm start
```

**Browser will open automatically** at `http://localhost:3000`

---

## 🎯 Alternative: Use Batch Files (Easier!)

I've created helper files for you:

### Option 1: Double-Click to Start

1. **Double-click `START_SERVER.bat`** → Starts backend
2. **Double-click `START_FRONTEND.bat`** → Starts frontend (in new window)

### Option 2: Manual Commands

```bash
# Terminal 1
npm run server

# Terminal 2 (new window)
npm start
```

---

## ✅ Verify Everything Works

1. **Backend Check:**
   - Open browser: http://localhost:5000/api/health
   - Should see: `{"success":true,"message":"Server is running"}`

2. **Frontend Check:**
   - Should open automatically at http://localhost:3000
   - You should see the home page

3. **Test Login:**
   - Click "Login" button
   - Click "Sign In" (no need to fill fields)
   - Should redirect to dashboard

---

## 🐛 Troubleshooting

### Error: "npm is not recognized"
**Cause:** Node.js not installed
**Fix:** 
1. Install Node.js from https://nodejs.org/
2. Restart computer
3. Open NEW terminal

### Error: "Cannot find module"
**Cause:** Dependencies not installed
**Fix:** Run `npm install`

### Error: "Port 5000 already in use"
**Cause:** Another program using port 5000
**Fix:** 
- Close other programs
- Or restart computer

### Error: "npm ERR! code ELIFECYCLE"
**Cause:** Installation issue
**Fix:**
```bash
rmdir /s node_modules
del package-lock.json
npm install
```

---

## 📋 Complete Checklist

- [ ] Node.js installed from https://nodejs.org/
- [ ] Computer restarted after Node.js installation
- [ ] `node --version` shows version number
- [ ] `npm --version` shows version number
- [ ] `npm install` completed successfully
- [ ] Backend running (`npm run server`)
- [ ] Frontend running (`npm start`)
- [ ] Browser opened at localhost:3000
- [ ] Can click login and see dashboard

---

## 🎉 Success!

When everything works:
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:3000
- ✅ Login button works
- ✅ All pages have back buttons
- ✅ All features functional

---

## 📚 Files Created for You

1. **INSTALL_NODEJS.md** - Detailed Node.js installation guide
2. **COMPLETE_SETUP_GUIDE.md** - Full setup instructions
3. **QUICK_START.md** - Quick reference
4. **START_SERVER.bat** - Double-click to start backend
5. **START_FRONTEND.bat** - Double-click to start frontend
6. **HOW_TO_RUN.md** - This file

---

## 🆘 Still Having Issues?

1. **Make sure Node.js is installed:**
   ```bash
   node --version
   ```

2. **Check you're in the right folder:**
   ```bash
   cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
   dir
   ```
   Should see: `package.json`, `server.js`

3. **Try clean install:**
   ```bash
   rmdir /s node_modules
   del package-lock.json
   npm install
   ```

4. **Read the error message carefully** - it usually tells you what's wrong

---

**Remember:** Install Node.js FIRST, then everything else will work!

