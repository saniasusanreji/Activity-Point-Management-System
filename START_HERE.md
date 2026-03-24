# ⚡ START HERE - KTU Activity System (Windows)

## 🚨 The Problem

Your frontend and backend are running, but:
1. ❌ **MongoDB is not running** (Connection refused on port 27017)
2. ❌ **Backend can't connect to database**
3. ❌ **Frontend shows API errors**

## ✅ Solution (3 Steps)

### Step 1: Install MongoDB (If Not Already Installed)

**Option A: MongoDB Community Edition (Recommended)**

1. Download: https://www.mongodb.com/try/download/community
2. Run the installer (mongodb-windows-x86_64-*.msi)
3. Choose "Run the MongoDB Community Server as a Windows Service" ✓
4. Click Install

**Option B: Portable MongoDB (Quick)**

1. Download: https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-5.0.3.zip
2. Extract to `C:\mongodb` (or anywhere you want)
3. Open PowerShell as Admin
4. Run:
   ```powershell
   & 'C:\mongodb\bin\mongod.exe' --dbpath 'C:\mongodb\data'
   ```

### Step 2: Verify MongoDB is Running

**In a NEW PowerShell window, run:**

```powershell
mongosh
```

You should see:
```
MongoDB shell version v5.0.0
connecting to: mongodb://127.0.0.1:27017
test>
```

Type `exit` to close.

### Step 3: Start Your Application (In Order)

**Terminal 1 - Backend:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB Connected: 127.0.0.1
```

**Terminal 2 - Frontend:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm start
```

Browser opens at: http://localhost:3000

---

## 🎯 Test It Works

### Login Test
Go to http://localhost:3000 and login with:

**Student:**
```
Email: arjun@college.edu
Password: password123
```

**Advisor:**
```
Email: advisor@ktu.edu.in
Password: password123
```

---

## 🔧 Quick Fixes If Still Broken

### If you get "ECONNREFUSED" on port 5000:
- [ ] Delete `node_modules` in backend
- [ ] Run `npm install` in backend
- [ ] Make sure port 5000 is not taken
  ```powershell
  netstat -ano | findstr :5000
  ```

### If you get "ECONNREFUSED 127.0.0.1:27017":
- [ ] MongoDB is NOT running
- [ ] Start MongoDB first (Step 1)
- [ ] Then start backend

### If frontend keeps showing errors:
- [ ] Hard refresh: Ctrl+Shift+R
- [ ] Clear cache: Ctrl+Shift+Delete
- [ ] Close browser completely and reopen

---

## 🎓 Complete Startup Sequence (Copy-Paste Ready)

**Terminal 1 - MongoDB (if not a Windows Service):**
```powershell
mongod --dbpath C:\data\db
# Wait for: "Ready to accept connections" message
```

**Terminal 2 - Backend:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm run dev
# Should show: "Server is running on port 5000"
```

**Terminal 3 - Frontend:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm start
# Browser opens automatically
```

---

## ✨ What You'll See When Everything Works

### Frontend (http://localhost:3000)
```
✅ Clean login page appears
✅ Can login with demo credentials
✅ Dashboard loads without errors
✅ Can add activities
✅ Points calculate automatically
```

### Backend Console (Terminal 2)
```
✅ "Server is running on port 5000"
✅ "MongoDB Connected: 127.0.0.1"
✅ No errors when you click buttons
```

---

## 📋 Verification Checklist

Before starting, check:

- [ ] MongoDB installed (or portable ready)
- [ ] Node.js 16+ installed (check: `node --version`)
- [ ] npm installed (check: `npm --version`)
- [ ] Both npm installs completed (no errors)
- [ ] All 3 terminals ready to use

---

## 🆘 Still Stuck?

### Check MongoDB is Running:
```powershell
# Open new PowerShell and try:
mongosh

# Should connect without errors
# Type 'exit' to quit
```

### Check Backend Starts:
```powershell
cd backend
npm run dev

# Should show "Server is running on port 5000"
```

### Check Frontend Compiles:
```powershell
cd frontend
npm start

# Should show "webpack compiled" without errors
```

---

## 🎉 Once It's Working

1. **Student Dashboard**: Add activities, upload certificates
2. **Advisor Dashboard**: Approve/reject activities
3. **Points tracking**: See calculations update live
4. **Database**: Check `mongodb://localhost:27017` in MongoDB Compass

---

## 📚 Next Steps

After everything is running:
1. Read `README.md` for full documentation
2. Try sample data: `node backend/seed.js`
3. Test all features from SETUP_GUIDE.md
4. Read API_DOCUMENTATION.md for details

---

**You're now ready to go! 🚀**

Press Ctrl+C to stop any service at any time.

---

**Status**: Ready for Development ✅
