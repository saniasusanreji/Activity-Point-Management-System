# 🪟 Windows Setup & Troubleshooting Guide

## ⚡ Quick Start for Windows Users

### Prerequisites Check
Open PowerShell and verify:
```powershell
node --version      # Should be v16 or higher
npm --version       # Should be v8 or higher
mongosh --version   # Optional - for MongoDB checking
```

---

## 🚀 Method 1: Quickest Start (2 minutes)

### If you have MongoDB installed as a Windows Service:

**Just double-click one of these:**
- `START.bat` (Command Prompt)
- `START.ps1` (PowerShell) - Right-click → Run with PowerShell

**It will:**
1. ✅ Automatically start MongoDB service
2. ✅ Install dependencies (if needed)
3. ✅ Start backend on port 5000
4. ✅ Start frontend on port 3000

---

## 🔧 Method 2: Manual Setup (Step-by-Step)

### Step A: MongoDB Installation

**Check if installed:**
```powershell
# Open PowerShell as Admin
Get-Service MongoDB
```

**If it says "Cannot find any service with name 'MongoDB'":**

Go to: https://www.mongodb.com/try/download/community
- Download Windows MSI installer
- Run installer
- Check "Install MongoDB as a Windows Service" ✓
- Finish installation

### Step B: Start Services (3 separate PowerShell windows)

**Window 1 - Backend (Port 5000):**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm run dev
```

**Window 2 - Frontend (Port 3000):**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm start
```

**That's it!** Frontend will auto-open at http://localhost:3000

---

## ✅ Verification Checklist

Run these commands to ensure everything is set up:

### 1. Node.js & npm
```powershell
node -v
npm -v
```
Expected: `v16.x.x` or higher

### 2. MongoDB Connection
```powershell
mongosh
# Type: exit
```
Expected: Connects without errors

### 3. Backend Running
```powershell
cd backend
npm run dev
```
Expected: "Server is running on port 5000"

### 4. Frontend Running
```powershell
cd frontend
npm start
```
Expected: Browser opens, no errors in console

---

## 🐛 Troubleshooting

### Issue 1: "Cannot connect ECONNREFUSED 127.0.0.1:27017"

**Problem**: MongoDB is not running

**Solution:**
```powershell
# Check if MongoDB service installed
Get-Service MongoDB

# If installed, start it:
Start-Service MongoDB

# Verify it's running:
Get-Service MongoDB | Select-Object Status
```

**If service doesn't exist:**
- Download MongoDB Community Edition
- Install with "Run as Windows Service" option checked
- Run above commands again

---

### Issue 2: "Port 5000 already in use"

**Problem**: Another application is using port 5000

**Solution:**
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID 12345 /F

# Or change the port in backend\.env
# Change: PORT=5000
# To:     PORT=5001
```

---

### Issue 3: "npm: The term 'npm' is not recognized"

**Problem**: npm not installed or not in PATH

**Solution:**
```powershell
# Install Node.js from https://nodejs.org
# Download LTS version and install it
# Close and reopen PowerShell

node --version   # Should work now
npm --version    # Should work now
```

---

### Issue 4: "Cannot connect to port 3000"

**Problem**: Frontend not starting

**Solution:**
```powershell
cd frontend

# Delete node_modules and reinstall
Remove-Item -Recurse node_modules
npm install

# Try again
npm start
```

---

### Issue 5: "webpack compiled with X warnings"

**Not an error!** It's just warnings. 

**Ignore if you see:**
- `FiEdit2 is defined but never used`
- `React Hook useEffect has missing dependency`
- `Proxy error` (on page load)

These are fixed in the latest code. Just login and test.

---

### Issue 6: "Failed to connect to database"

**Solution Steps:**

1. **Check MongoDB is running:**
   ```powershell
   mongosh
   # Should connect without errors
   # Type: exit
   ```

2. **Check backend .env file:**
   ```powershell
   # Open backend\.env
   # Should have: MONGODB_URI=mongodb://127.0.0.1:27017/ktu-activity
   ```

3. **Clear and restart:**
   ```powershell
   # Stop backend (Ctrl+C)
   # Stop MongoDB: Stop-Service MongoDB
   # Wait 5 seconds
   # Start MongoDB: Start-Service MongoDB
   # Start backend: npm run dev
   ```

---

## 🎯 Complete Working Flow

### 1. First Time Setup
```powershell
# Terminal 1: Install and start backend
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm install
npm run dev

# Terminal 2: Install and start frontend
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm install
npm start

# Browser opens at http://127.0.0.1:3000
```

### 2. Subsequent Startups
```powershell
# Just open 2 terminals and run:
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm start
```

---

## 💡 Pro Tips

### Tip 1: Auto-start MongoDB on Boot
```powershell
# Run as Admin:
Set-Service MongoDB -StartupType Automatic

# Verify:
Get-Service MongoDB | Select-Object StartType
```

### Tip 2: Quick Port Check
```powershell
# See all services running on ports
netstat -ano | findstr LISTENING
```

### Tip 3: MongoDB GUI Inspector
Download MongoDB Compass: https://www.mongodb.com/products/compass

Shows your database visually!

### Tip 4: Clear Cache & Cookies
Frontend acting weird? Clear browser data:
- Chrome: Ctrl+Shift+Delete → "Cookies and other site data"
- Edge/Firefox: Similar menu
- Then hard refresh: Ctrl+Shift+R

---

## 📋 Windows Service Commands Cheat Sheet

```powershell
# Check if service exists
Get-Service MongoDB

# Start service
Start-Service MongoDB

# Stop service
Stop-Service MongoDB

# Restart service
Restart-Service MongoDB

# Check status
Get-Service MongoDB | Select-Object Status

# Set to auto-start on boot
Set-Service MongoDB -StartupType Automatic

# Disable auto-start
Set-Service MongoDB -StartupType Manual
```

---

## 🎓 Understanding the Architecture on Windows

```
┌─────────────────────────────────────┐
│         Windows System              │
├─────────────────────────────────────┤
│                                     │
│  MongoDB (Port 27017)               │
│     └─ Windows Service              │
│                                     │
│  Backend (Port 5000)                │
│     └─ PowerShell Window            │
│        └─ Connects to MongoDB       │
│                                     │
│  Frontend (Port 3000)               │
│     └─ PowerShell Window            │
│        └─ Connects to Backend       │
│                                     │
│  Browser                            │
│     └─ Opens http://127.0.0.1:3000 │
│        └─ Connects to Frontend      │
│                                     │
└─────────────────────────────────────┘
```

---

## ✨ You're Ready!

Once everything is running:

1. **Open browser**: http://127.0.0.1:3000
2. **Login with**: 
   - Email: `arjun@college.edu`
   - Password: `password123`
3. **Try the features**:
   - Add activity
   - Upload certificate
   - Check points
   - (Switch to advisor tab in browser dev tools to test approval)

---

## 📞 Still Stuck?

1. **Check START_HERE.md** - Basic setup guide
2. **Check console errors** (Press F12 in browser)
3. **Check backend logs** (Look at PowerShell terminal)
4. **Google the error message** (Most are documented)
5. **Ask ChatGPT** with the error message

---

**Status**: Windows Setup Complete ✅

Good luck! 🚀
