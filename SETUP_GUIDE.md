# KTU Activity Point Management System 2024
# Quick Start Guide

## 🚀 Quick Start (5 minutes)

### Step 1: Install MongoDB (if not already installed)
- Download from https://www.mongodb.com/try/download/community
- Install and run MongoDB service

### Step 2: Setup Backend

```bash
cd backend
npm install
node seed.js  # Load sample data
npm run dev
```

Backend runs on http://localhost:5000

### Step 3: Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend opens at http://localhost:3000

### Step 4: Login with Demo Account

**Student Demo**
- Email: `arjun@college.edu`
- Password: `password123`

**Advisor Demo**
- Email: `advisor@ktu.edu.in`
- Password: `password123`

---

## 🎯 Key Features to Test

### As a Student:
1. Login to dashboard
2. Click "Add New Activity"
3. Fill the form with:
   - Activity Title
   - Select Group (I, II, or III)
   - Choose Category based on group
   - Select Level (College to International)
   - Pick Participation Type
   - Upload a certificate (PDF/JPG/PNG)
   - Submit

4. View your activities in the table
5. Check points progress (Red = incomplete, Green = complete)
6. Need 120 total + 40 per group to complete

### As an Advisor:
1. Login to advisor dashboard
2. See all students in left panel
3. Search for a student
4. Click student to see:
   - Student details
   - All submitted activities
   - Points breakdown

5. Approve or Reject pending activities

---

## 📊 Points System (KTU 2024)

### How Points Work:

**Participation Based:**
- College Level: 1 point
- Zonal Level: 5 points
- State Level: 10 points
- National Level: 20 points
- International Level: 40 points

**Winner Rules:**
- If you win, you get winner points (not participation points)
- Different points for individual vs group events
- Max 40 points per group counted

**Example:**
- Win 1st place at State level (Individual) = 10 points
- Participate at National level = 20 points
- Participate at College level = 1 point

---

## 🗂️ Folder Structure Explained

```
backend/
  ├── models/            → Database schemas
  ├── controllers/       → Business logic
  ├── routes/           → API endpoints
  ├── middleware/       → Authentication & file upload
  ├── utils/            → Point calculator
  ├── config/           → Database connection
  ├── uploads/          → Uploaded certificates
  └── server.js         → Main server file

frontend/
  ├── pages/            → Full page components
  ├── components/       → Reusable components
  ├── context/          → State management
  └── public/           → Static files
```

---

## 🔧 Common Issues & Solutions

### Backend won't start
- ❌ MongoDB not running
- ✅ Start MongoDB service first

- ❌ Port 5000 busy
- ✅ Change PORT in .env or kill process using port 5000

### Frontend shows "Cannot find module"
- ❌ Dependencies not installed
- ✅ Run `npm install` in frontend folder

### Certificates not uploading
- ❌ File size > 5MB or wrong format
- ✅ Use PDF, JPG, or PNG under 5MB

### API connection error
- ❌ Backend not running
- ✅ Check backend is running on port 5000

### Points not calculating
- ❌ Activity status is "Pending"
- ✅ Advisor must approve activity first

---

## 🔑 Important Endpoints

### All endpoints need `Authorization: Bearer {token}` header

**Login**
```
POST /api/auth/login
Body: { email, password }
```

**Add Activity**
```
POST /api/activities
Headers: Authorization
Form-data: title, group, category, level, participationType, eventType, certificate (file)
```

**Get My Activities**
```
GET /api/activities
Headers: Authorization
```

**Approve Activity** (Advisor only)
```
PUT /api/advisor/activities/{id}/approve
Headers: Authorization
```

**Get All Students** (Advisor only)
```
GET /api/advisor/students
Headers: Authorization
```

---

## 📱 Mobile Testing

The application is responsive and works on:
- ✅ Desktop (1920x1080 and above)
- ✅ Tablet (768x1024)
- ⚠️ Mobile (360x640) - Limited, designed for desktop

---

## 📝 Database Collections

### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "student" | "advisor",
  enrollmentId: String (students only),
  department: String (advisors only),
  createdAt: Date,
  updatedAt: Date
}
```

### Activities
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: User),
  title: String,
  group: 1 | 2 | 3,
  category: String,
  level: 1 | 2 | 3 | 4 | 5,
  participationType: String,
  eventType: "Individual" | "Group",
  points: Number,
  certificatePath: String,
  status: "Pending" | "Approved" | "Rejected",
  rejectionReason: String,
  eventDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎓 Sample Test Cases

### Test 1: Complete Requirements
1. Student adds:
   - 1 Group I activity at Level 3 (10 points)
   - 1 Group II activity at Level 4 (20 points)
   - 1 Group III activity at Level 2 (5 points)
2. Advisor approves all
3. Check: Should show 35 points (not enough)

### Test 2: Win Activities
1. Student adds winner activity (1st place)
2. Points calculate as winner points only
3. Participation type should be "Winner (1st)"

### Test 3: Same Group Preference
1. Student adds 3 activities in Group I
2. Each worth 30, 20, 15 points
3. Max 40 per group, so only 40 counted

---

## 🚀 For Production

### Before Deploying:

1. **Secure JWT Secret**
   ```
   Generate: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Use MongoDB Atlas** instead of local MongoDB
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ktu-activity
   ```

3. **Use AWS S3** for file storage instead of local uploads

4. **Enable HTTPS** on production

5. **Add rate limiting** to prevent abuse

6. **Set NODE_ENV=production**

---

## 📞 Need Help?

1. Check the complete README.md
2. Look at error messages in browser console (F12)
3. Check server logs for backend errors
4. Verify .env files are configured
5. Ensure MongoDB is running

---

**Happy testing! 🎉**
