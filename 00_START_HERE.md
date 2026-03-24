# 🎯 KTU SYSTEM - QUICK START CHECKLIST

## ⚡ 3-STEP STARTUP (5 minutes)

### ✅ Step 1: MongoDB is NOT Installed - FIX THIS FIRST!

**Error:** `Cannot find any service with service name 'MongoDB'`

**Solution:** → **Read [INSTALL_MONGODB.md](INSTALL_MONGODB.md)** NOW!

This guide will show you:
- How to install MongoDB properly
- Fastest way (portable, 2 min)
- How to verify it's working

**Choose ONE method and come back here when done!**

---

### ✅ Step 2: Start Backend (After MongoDB is running)

**Open PowerShell and run:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm run dev
```

**Expected output:**
```
Server is running on port 5000
MongoDB Connected: 127.0.0.1
```

**If error?** → Check `FIXES_APPLIED.md`

---

### ✅ Step 3: Start Frontend

**Open NEW PowerShell and run:**
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm start
```

**Expected:** Browser opens at `http://127.0.0.1:3000`

---

## 🎓 Login & Explore

### Demo Account:
```
Email:    arjun@college.edu
Password: password123
Role:     Student
```

### Test These Features:
- [ ] Login successfully
- [ ] View dashboard
- [ ] Add new activity
- [ ] Upload certificate
- [ ] See points calculated
- [ ] Switch to advisor view (check console)

---

## 📍 TROUBLESHOOTING

### MongoDB Not Running?
→ Read [INSTALL_MONGODB.md](INSTALL_MONGODB.md)

### Can't connect to MongoDB?
→ Check if MongoDB terminal shows "waiting for connections"

### Backend won't start?
→ Make sure MongoDB is running in another terminal first

### Frontend blank page?
→ Press Ctrl+Shift+R to hard refresh

---

## 📚 DOCUMENTATION

| Question | File |
|----------|------|
| **MongoDB not found?** | **[INSTALL_MONGODB.md](INSTALL_MONGODB.md)** |
| How do I start? | [START_HERE.md](START_HERE.md) |
| Windows specific help? | [WINDOWS_SETUP.md](WINDOWS_SETUP.md) |
| What was fixed? | [FIXES_APPLIED.md](FIXES_APPLIED.md) |
| Full feature docs? | [README.md](README.md) |
| File locations? | [QUICK_REFERENCE.md](QUICK_REFERENCE.md) |

---

## ✨ Architecture

```
Browser (3000)  →  Frontend React  →  Backend Node (5000)  →  MongoDB (27017)
```

All connections work once MongoDB is installed and running.

---

## 🚀 Status

⚠️ **Waiting for MongoDB installation**
✅ All code fixed
✅ All configurations set  
✅ Ready once MongoDB is installed

**👉 First, install MongoDB using [INSTALL_MONGODB.md](INSTALL_MONGODB.md)**

---

**Last Updated:** Today  
**Next Step:** Install MongoDB and come back

