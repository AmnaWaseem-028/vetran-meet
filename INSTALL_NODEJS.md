# How to Install Node.js - Step by Step

## 🎯 The Problem

You're getting this error:
```
npm : The term 'npm' is not recognized
```

This means **Node.js is NOT installed** on your computer.

---

## ✅ Solution: Install Node.js

### Step 1: Download Node.js

1. **Open your web browser**
2. **Go to:** https://nodejs.org/
3. **You'll see two buttons:**
   - **LTS** (Long Term Support) - **Click this one!**
   - Current (Latest features)
4. **Click the green "LTS" button** - it will download automatically

### Step 2: Install Node.js

1. **Find the downloaded file** (usually in Downloads folder)
   - File name: `node-vXX.XX.X-x64.msi` (version number will vary)

2. **Double-click the file** to start installation

3. **Follow the installation wizard:**
   - Click **"Next"** on the welcome screen
   - **Accept the license** → Click "Next"
   - **Choose installation location** → Click "Next" (default is fine)
   - **Select components** → Make sure everything is checked → Click "Next"
   - **Click "Install"** (may ask for admin permission - click "Yes")
   - **Wait for installation** (1-2 minutes)
   - **Click "Finish"**

### Step 3: Verify Installation

1. **Close ALL terminal/PowerShell windows**

2. **Open a NEW PowerShell or Command Prompt:**
   - Press `Windows Key + X`
   - Click "Windows PowerShell" or "Terminal"

3. **Type these commands:**
   ```bash
   node --version
   ```
   Press Enter. You should see something like: `v18.17.0`

   ```bash
   npm --version
   ```
   Press Enter. You should see something like: `9.6.7`

4. **If you see version numbers** → ✅ **SUCCESS!** Node.js is installed!

5. **If you still see "not recognized"**:
   - **Restart your computer**
   - Open a NEW terminal
   - Try again

---

## 🚀 After Node.js is Installed

### Step 1: Navigate to Project Folder

1. **Open PowerShell/Terminal**

2. **Type this command:**
   ```bash
   cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
   ```
   Press Enter

3. **Verify you're in the right place:**
   ```bash
   dir
   ```
   You should see: `package.json`, `server.js`, `src`, etc.

### Step 2: Install Project Dependencies

```bash
npm install
```

**What this does:**
- Downloads all required packages
- Creates `node_modules` folder
- Takes 2-5 minutes

**Wait for it to finish!** You'll see:
```
added 1234 packages in 2m
```

### Step 3: Start Backend Server

**Keep the terminal open and type:**
```bash
npm run server
```

**You should see:**
```
🚀 Server is running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api
```

**✅ Backend is running!** Keep this terminal open.

### Step 4: Start Frontend (New Terminal)

1. **Open a NEW PowerShell/Terminal window**

2. **Navigate to project folder again:**
   ```bash
   cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
   ```

3. **Start frontend:**
   ```bash
   npm start
   ```

4. **Browser will open automatically** at `http://localhost:3000`

---

## 🎯 Quick Command Summary

```bash
# 1. Install dependencies (one-time, after Node.js is installed)
npm install

# 2. Start backend (Terminal 1)
npm run server

# 3. Start frontend (Terminal 2 - new window)
npm start
```

---

## ❌ Common Issues

### Issue 1: "npm is not recognized" after installing Node.js
**Solution:**
1. Restart your computer
2. Open a NEW terminal
3. Try `node --version` again

### Issue 2: Installation stuck or slow
**Solution:**
- Check internet connection
- Close other programs
- Wait patiently (can take 5-10 minutes)

### Issue 3: "Permission denied" errors
**Solution:**
- Right-click PowerShell → "Run as Administrator"
- Try again

### Issue 4: "Port 5000 already in use"
**Solution:**
- Close other programs
- Or restart computer
- Try `npm run server` again

---

## ✅ Success Checklist

- [ ] Node.js downloaded from https://nodejs.org/
- [ ] Node.js installed successfully
- [ ] Computer restarted
- [ ] `node --version` shows version number
- [ ] `npm --version` shows version number
- [ ] `npm install` completed successfully
- [ ] `npm run server` shows "Server is running"
- [ ] `npm start` opens browser at localhost:3000

---

## 🆘 Still Need Help?

1. **Check Node.js installation:**
   - Go to: https://nodejs.org/
   - Make sure you downloaded the LTS version
   - Reinstall if needed

2. **Check if you're in the right folder:**
   ```bash
   cd "C:\Users\Taskeen Ajmal\Desktop\veteran-meet"
   dir
   ```
   Should see: `package.json`, `server.js`

3. **Try clean install:**
   ```bash
   # Delete node_modules if it exists
   rmdir /s node_modules
   del package-lock.json
   
   # Reinstall
   npm install
   ```

---

## 📞 Next Steps

Once Node.js is installed and `npm install` works:

1. ✅ Backend: `npm run server` (Terminal 1)
2. ✅ Frontend: `npm start` (Terminal 2)
3. ✅ Test: Open browser → Click Login → Should work!

---

**Remember:** You MUST install Node.js first before running any npm commands!

