# 🚨 MongoDB Service Not Found - COMPLETE INSTALLATION GUIDE

## Problem
```
Start-Service : Cannot find any service with service name 'MongoDB'.
```

This means MongoDB is **not installed** on your Windows system.

---

## ✅ SOLUTION: Install MongoDB (Choose ONE method)

## 🔧 Method 1: MongoDB Community Edition (RECOMMENDED - 5 minutes)

### Step 1: Download
Go to: **https://www.mongodb.com/try/download/community**

Click "Download" for Windows MSI installer (latest version)

### Step 2: Install
1. Run the `.msi` file you just downloaded
2. Click "Next" through the installer
3. **IMPORTANT:** When you see "Install MongoDB as a Windows Service"
   - ✅ **CHECK THIS BOX**
   - Service Name: MongoDB (default is fine)
4. Click "Install"
5. Finish installation

### Step 3: Verify
Open PowerShell and run:
```powershell
Get-Service MongoDB
```

Should show status: `Running` ✅

---

## ⚡ Method 2: Portable MongoDB (NO INSTALLATION - Quickest!)

### Step 1: Download
https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-5.0.19.zip

Extract to: `C:\mongodb`

### Step 2: Create Data Directory
```powershell
mkdir C:\mongodb\data
```

### Step 3: Start MongoDB
**Open PowerShell (NOT as Admin) and run:**
```powershell
C:\mongodb\bin\mongod.exe --dbpath C:\mongodb\data
```

**You should see:**
```
[initandlisten] waiting for connections on port 27017
[initandlisten] ready to accept connections
```

**Keep this terminal open** while using the application!

---

## 🔄 Method 3: Using Chocolatey (If Installed)

```powershell
choco install mongodb-community
```

Then verify:
```powershell
Get-Service MongoDB
```

---

## ✅ VERIFY MONGODB IS WORKING

**Open a NEW PowerShell and run:**
```powershell
mongosh
```

Should show:
```
MongoDB shell version v5.0.0
connecting to: mongodb://127.0.0.1:27017/?directConnection=true
test>
```

Type `exit` to close.

---

## 🚀 NOW START YOUR APPLICATION

### Terminal 1 - Backend:
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\backend
npm run dev
```

Should show:
```
Server is running on port 5000
MongoDB Connected: 127.0.0.1
```

### Terminal 2 - Frontend:
```powershell
cd C:\Users\hp\OneDrive\Desktop\activity\frontend
npm start
```

Browser opens at: http://127.0.0.1:3000

---

## 🎯 QUICKEST PATH (Portable MongoDB - 2 minutes)

1. **Download:** https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-5.0.19.zip
2. **Extract to:** C:\mongodb
3. **Create folder:** C:\mongodb\data
4. **Open PowerShell** and run:
   ```powershell
   C:\mongodb\bin\mongod.exe --dbpath C:\mongodb\data
   ```
5. **Keep that terminal open**
6. **Open 2 new terminals** and follow "NOW START YOUR APPLICATION" above

---

## 🆘 Still Need Help?

### Check if MongoDB is installed:
```powershell
# See all services that contain "mongo"
Get-Service | Select-Object Name, Status | findstr -i mongo
```

### Check MongoDB folder exists:
```powershell
Test-Path C:\Program Files\MongoDB\Server
```

### Check if mongod.exe exists (portable):
```powershell
Test-Path C:\mongodb\bin\mongod.exe
```

---

## 📋 Recommended: Method 1 (MongoDB Service)

Most reliable. Once installed:
- Auto-starts on Windows boot
- Works in background
- Simple one-command start: `Start-Service MongoDB`

---

## 🎓 After MongoDB is Running

You should see this sequence:

1. **PowerShell 1** (MongoDB - if portable):
   ```
   [initandlisten] waiting for connections on port 27017
   ```

2. **PowerShell 2** (Backend):
   ```
   Server is running on port 5000
   MongoDB Connected: 127.0.0.1
   ```

3. **PowerShell 3** (Frontend):
   ```
   webpack compiled...
   ```

4. **Browser** (Auto-opens):
   ```
   http://127.0.0.1:3000 - Login page loads
   ```

---

**Once you have MongoDB running, jump back to `00_START_HERE.md` and continue from Step 2!**
