# QUICK REFERENCE GUIDE

## 🎯 Where to Find Everything

### 📸 Screenshots/Demo
- Login page: `frontend/src/pages/Login.js`
- Student dashboard: `frontend/src/pages/StudentDashboard.js`
- Advisor dashboard: `frontend/src/pages/AdvisorDashboard.js`

### 🔐 Authentication
- Auth logic: `backend/controllers/authController.js`
- Auth routes: `backend/routes/authRoutes.js`
- Auth middleware: `backend/middleware/auth.js`
- Login page: `frontend/src/pages/Login.js`

### 📚 Activity Management
- Student activities: `backend/controllers/activityController.js`
- Activity routes: `backend/routes/activityRoutes.js`
- Activity model: `backend/models/Activity.js`
- Add activity form: `frontend/src/components/ActivityForm.js`
- Activity list: `frontend/src/components/ActivityList.js`

### 👤 Advisor Features
- Advisor logic: `backend/controllers/advisorController.js`
- Advisor routes: `backend/routes/advisorRoutes.js`
- Advisor UI: `frontend/src/pages/AdvisorDashboard.js`

### 📊 Points System
- Point calculator: `backend/utils/pointCalculator.js`
- Points card UI: `frontend/src/components/PointsCard.js`

### 🗄️ Database
- User model: `backend/models/User.js`
- Activity model: `backend/models/Activity.js`
- DB connection: `backend/config/db.js`
- Sample data: `backend/seed.js`

### 📁 Configuration
- Backend env: `backend/.env`
- Frontend env: `frontend/.env` (optional)
- Tailwind config: `frontend/tailwind.config.js`
- PostCSS config: `frontend/postcss.config.js`

### 📖 Documentation
- Complete guide: `README.md`
- Quick setup: `SETUP_GUIDE.md`
- API docs: `API_DOCUMENTATION.md`
- Build summary: `BUILD_SUMMARY.md`
- This file: `QUICK_REFERENCE.md`

### 🐳 Deployment
- Docker compose: `docker-compose.yml`
- Backend Docker: `backend/Dockerfile`
- Frontend Docker: `frontend/Dockerfile`

---

## 🚀 Command Reference

### Backend

```bash
# Install
cd backend && npm install

# Development
npm run dev

# Production
npm start

# Seed data
node seed.js
```

### Frontend

```bash
# Install
cd frontend && npm install

# Development
npm start

# Build
npm run build
```

### Docker

```bash
# Run entire stack
docker-compose up

# Stop
docker-compose down

# Rebuild
docker-compose up --build
```

---

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ktu-activity
JWT_SECRET=your_secret_key_here
NODE_ENV=development
MAX_FILE_SIZE=5242880
```

### Frontend (.env.local) - Optional
```
REACT_APP_API_URL=http://localhost:5000
```

---

## 📋 Key Concepts

### Point Calculation
- Based on Group (1, 2, 3)
- Based on Level (1-5 = 1,5,10,20,40 points)
- Based on Event Type (Individual/Group)
- Based on Participation (Participation/Winner)
- Max 40 per group
- Min 120 total + 40 per group to complete

### User Roles
- **Student**: Submit activities, view points
- **Advisor**: Approve activities, view all students

### Activity Status
- **Pending**: Awaiting advisor review
- **Approved**: Points counted
- **Rejected**: No points, can resubmit

### File Upload
- Types: PDF, JPG, PNG
- Size: Max 5MB
- Location: `/backend/uploads/`

---

## 🧪 Testing Checklist

### Student Flow
- [ ] Register as student
- [ ] Login with credentials
- [ ] Add activity with all fields
- [ ] Upload certificate
- [ ] View activity in list
- [ ] Check points calculated
- [ ] Update pending activity
- [ ] Delete pending activity
- [ ] Wait for advisor approval
- [ ] See points update

### Advisor Flow
- [ ] Register as advisor
- [ ] Login with credentials
- [ ] View all students
- [ ] Search for student
- [ ] Click student to see details
- [ ] See student activities
- [ ] Approve pending activity
- [ ] Reject activity with reason
- [ ] See points update

### Point System
- [ ] Check point calculation
- [ ] Verify group limits (max 40)
- [ ] Confirm total calculation
- [ ] Test winner vs participation
- [ ] Test individual vs group events

---

## 🛠️ Customization Guide

### Add New Category
**File**: `backend/utils/pointCalculator.js`

```javascript
// In POINT_STRUCTURE, add to any group:
'New Category': { 
  individual: [1, 5, 10, 20, 40], 
  group: [1, 3, 5, 15, 30] 
}
```

### Add New Level
**File**: `backend/utils/pointCalculator.js` & `frontend/src/components/ActivityForm.js`

Modify levels array and update form select options.

### Change Points
**File**: `backend/utils/pointCalculator.js`

Update the point arrays in `POINT_STRUCTURE`.

### Modify UI Theme
**File**: `frontend/tailwind.config.js`

Update colors, fonts, and spacing.

---

## 📞 Common Issues

### Port Already in Use
```bash
# Mac/Linux
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MongoDB Connection Failed
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Check MongoDB credentials

### File Upload Failed
- Check file size (max 5MB)
- Verify file type (PDF, JPG, PNG)
- Check `/uploads` directory exists

### Token Expired
- Clear localStorage
- Login again
- Token should refresh

---

## 🔗 Important Endpoints (Copy-Paste Ready)

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
```

### Activities
```
POST /api/activities
GET /api/activities
GET /api/activities/:id
PUT /api/activities/:id
DELETE /api/activities/:id
```

### Advisor
```
GET /api/advisor/students
GET /api/advisor/students/:studentId
PUT /api/advisor/activities/:activityId/approve
PUT /api/advisor/activities/:activityId/reject
```

---

## 📊 Database Queries

### Find all students
```javascript
db.users.find({ role: "student" })
```

### Get student activities
```javascript
db.activities.find({ studentId: ObjectId("...") })
```

### Get pending activities
```javascript
db.activities.find({ status: "Pending" })
```

### Calculate student points
```javascript
db.activities.aggregate([
  { $match: { studentId: ObjectId("..."), status: "Approved" } },
  { $group: { _id: "$group", total: { $sum: "$points" } } }
])
```

---

## 🎨 CSS Classes (Tailwind)

### Color Indicators
```
Red (Incomplete):      text-red-600, bg-red-100
Green (Complete):      text-green-600, bg-green-100
Yellow (Pending):      text-yellow-600, bg-yellow-100
Blue (Primary):        bg-blue-600, text-blue-600
```

### Common Patterns
```
Card:                  bg-white rounded-lg shadow-lg p-6
Button:                bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg
Input:                 border border-gray-300 rounded-lg px-4 py-2
Table Header:          bg-gray-50 border-b border-gray-200
```

---

## 📱 Developer Tools

### Useful Extensions
- REST Client (VS Code) - Test APIs
- MongoDB Compass - View database
- React Developer Tools - Debug React
- Redux DevTools - If adding Redux

### Testing Tools
- Postman - API testing
- Thunder Client - API testing
- cURL - Command line API testing
- MongoDB Shell - Database queries

---

## 🚀 Deployment Checklist

### Before Deploying
- [ ] Update JWT_SECRET in .env
- [ ] Change MongoDB to Atlas
- [ ] Set NODE_ENV=production
- [ ] Test all routes
- [ ] Remove debug console.logs
- [ ] Setup S3 for file storage
- [ ] Configure CORS properly
- [ ] Review security settings
- [ ] Setup email notifications
- [ ] Create admin account

### Deployment Platforms
- Heroku (Backend)
- Vercel (Frontend)
- AWS S3 (File storage)
- MongoDB Atlas (Database)

---

## 📚 File-by-File Guide

### Must-Read Files (in order)
1. `README.md` - Overview
2. `SETUP_GUIDE.md` - Getting started
3. `backend/server.js` - Server entry point
4. `backend/utils/pointCalculator.js` - Point logic
5. `frontend/src/App.js` - Frontend structure
6. `API_DOCUMENTATION.md` - All endpoints

### Most Important Files
1. `backend/utils/pointCalculator.js` - Business logic
2. `backend/controllers/activityController.js` - API logic
3. `backend/models/Activity.js` - Data structure
4. `frontend/src/pages/StudentDashboard.js` - Main UI
5. `frontend/src/context/AuthContext.js` - State management

---

## 💡 Tips & Tricks

### Debugging
- Check browser console (F12)
- Check server logs in terminal
- Use MongoDB Compass to view data
- Use Postman to test APIs

### Performance
- Use MongoDB indexes for large collections
- Compress images before uploading
- Cache JWT tokens
- Use CDN for static files

### Security
- Never commit .env files
- Change JWT_SECRET in production
- Use HTTPS in production
- Validate all inputs server-side
- Update dependencies regularly

---

## 🎓 Learning Resources

### Within This Project
- Clean code examples
- RESTful API design
- Middleware patterns
- Form validation
- Authentication flow
- Database modeling

### External References
- MongoDB Docs: https://docs.mongodb.com/
- Express Docs: https://expressjs.com/
- React Docs: https://react.dev/
- Tailwind Docs: https://tailwindcss.com/

---

## ✨ Final Notes

- All code is commented
- All endpoints are documented
- All forms are validated
- All responses are structured
- All errors are handled
- All requirements are met

**You're ready to go! 🚀**

---

**Last Updated**: January 2025
**Status**: Production Ready ✅
