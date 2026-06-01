# Complete Setup Guide - Veteran Meet

## ⚠️ IMPORTANT: Node.js Installation Required

The error you're seeing (`npm is not recognized`) means **Node.js is not installed** on your computer.

---

## 📥 Step 1: Install Node.js

### For Windows:

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the **LTS version** (Long Term Support)
   - Choose the Windows Installer (.msi) - 64-bit

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through all steps
   - **IMPORTANT:** Make sure "Add to PATH" is checked (it should be by default)
   - Click "Install"
   - Wait for installation to complete

3. **Verify Installation:**
   - Close and reopen your terminal/PowerShell
   - Run these commands:
   ```bash
   node --version
   npm --version
   ```
   - You should see version numbers (e.g., v18.17.0 and 9.6.7)

4. **If still not working:**
   - Restart your computer
   - Open a NEW terminal/PowerShell window
   - Try again

---

## 🚀 Step 2: Install Project Dependencies

Once Node.js is installed:

1. **Open Terminal/PowerShell in project folder:**
   - Navigate to: `C:\Users\Taskeen Ajmal\Desktop\veteran-meet`
   - Or right-click in the folder → "Open in Terminal"

2. **Install dependencies:**
   ```bash
   npm install
   ```
   
   This will install all required packages. Wait for it to complete (may take 2-5 minutes).

3. **If you see errors:**
   - Make sure you're in the correct folder
   - Check your internet connection
   - Try: `npm install --legacy-peer-deps`

---

## 🖥️ Step 3: Start the Backend Server

### Option A: Start Backend Only

1. **Open a terminal in the project folder**

2. **Start the backend:**
   ```bash
   npm run server
   ```
   
   You should see:
   ```
   🚀 Server is running on http://localhost:5000
   📡 API endpoints available at http://localhost:5000/api
   ```

3. **Keep this terminal open** - the server needs to keep running

### Option B: Start Both Backend and Frontend Together

1. **Install concurrently (one-time):**
   ```bash
   npm install -g concurrently
   ```

2. **Start both servers:**
   ```bash
   npm run dev
   ```
   
   This will start:
   - Backend on `http://localhost:5000`
   - Frontend on `http://localhost:3000`

---

## 🌐 Step 4: Start the Frontend (if not using Option B)

1. **Open a NEW terminal/PowerShell window**

2. **Navigate to project folder:**
   ```bash
   cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
   ```

3. **Start the frontend:**
   ```bash
   npm start
   ```
   
   The browser should automatically open to `http://localhost:3000`

---

## ✅ Step 5: Verify Everything Works

1. **Check Backend:**
   - Open browser: http://localhost:5000/api/health
   - Should see: `{"success":true,"message":"Server is running"}`

2. **Check Frontend:**
   - Should open automatically at http://localhost:3000
   - You should see the home page

3. **Test Login:**
   - Click "Login" button
   - Click "Sign In" without filling fields
   - Should redirect to dashboard

---

## 🐛 Common Errors and Solutions

### Error: "npm is not recognized"
**Solution:** Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- Restart your computer
- Open a NEW terminal

### Error: "Cannot find module 'express'"
**Solution:** Dependencies not installed
```bash
npm install
```

### Error: "Port 5000 already in use"
**Solution:** Another program is using port 5000
- Close other applications
- Or change port in `server.js` (line 8):
  ```javascript
  const PORT = process.env.PORT || 5001; // Change to 5001
  ```

### Error: "EADDRINUSE: address already in use"
**Solution:** Server is already running
- Close the terminal running the server
- Or kill the process:
  ```bash
  # Windows PowerShell
  netstat -ano | findstr :5000
  taskkill /PID <process_id> /F
  ```

### Error: "Module not found"
**Solution:** Missing dependencies
```bash
npm install
```

### Error: "npm ERR! code ELIFECYCLE"
**Solution:** Try cleaning and reinstalling
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

---

## 📋 Complete Step-by-Step Checklist

- [ ] **Install Node.js** from https://nodejs.org/
- [ ] **Restart computer** after installing Node.js
- [ ] **Open new terminal** in project folder
- [ ] **Run `node --version`** - should show version number
- [ ] **Run `npm --version`** - should show version number
- [ ] **Run `npm install`** - wait for completion
- [ ] **Open terminal 1** - run `npm run server`
- [ ] **Open terminal 2** - run `npm start`
- [ ] **Check backend** - http://localhost:5000/api/health
- [ ] **Check frontend** - http://localhost:3000
- [ ] **Test login** - click login button

---

## 🎯 Quick Start (After Node.js is Installed)

```bash
# 1. Install dependencies (one-time)
npm install

# 2. Start backend (Terminal 1)
npm run server

# 3. Start frontend (Terminal 2 - new window)
npm start
```

---

## 📞 Still Having Issues?

1. **Check Node.js installation:**
   ```bash
   node --version
   npm --version
   ```

2. **Check if you're in the right folder:**
   ```bash
   pwd  # Shows current directory
   ls   # Shows files (should see package.json, server.js)
   ```

3. **Check for errors:**
   - Read the error message carefully
   - Check if it mentions missing modules
   - Verify internet connection

4. **Try these commands in order:**
   ```bash
   # Clean install
   rm -rf node_modules
   rm package-lock.json
   npm install
   
   # Start server
   npm run server
   ```

---

## 🎉 Success Indicators

When everything is working, you should see:

**Terminal 1 (Backend):**
```
🚀 Server is running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**Terminal 2 (Frontend):**
```
Compiled successfully!
You can now view veteran-meet in the browser.
  Local:            http://localhost:3000
```

**Browser:**
- Home page loads
- Login button works
- Can navigate between pages

---

## 📚 Additional Resources

- Node.js Download: https://nodejs.org/
- npm Documentation: https://docs.npmjs.com/
- Express.js Guide: https://expressjs.com/

---

**Remember:** Always keep the backend server running while using the app!

