# KTU Activity Point Management System 2024

A comprehensive full-stack web application for managing student activity points according to KTU (Kerala Technological University) 2024 scheme requirements.

## 🎯 Overview

This system manages activity point submissions and approvals for students across three categories:
- **Group I**: Arts, Sports & Culture
- **Group II**: Professional Activities  
- **Group III**: Social Service

**Minimum Requirement**: 120 total points with minimum 40 points from each group.

## 🏗️ Technology Stack

### Backend
- **Runtime**: Node.js 16+
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **CORS**: Enabled for frontend communication

### Frontend
- **Library**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Icons**: React Icons

## 📁 Project Structure

```
activity/
├── backend/
│   ├── models/
│   │   ├── User.js              # User schema (Student/Advisor)
│   │   └── Activity.js          # Activity schema
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── activityController.js # Student activity management
│   │   └── advisorController.js # Advisor functionalities
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── activityRoutes.js    # Activity endpoints
│   │   └── advisorRoutes.js     # Advisor endpoints
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── uploadHandler.js     # File upload configuration
│   ├── utils/
│   │   └── pointCalculator.js   # KTU point calculation logic
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── uploads/                 # Uploaded certificates
│   ├── server.js                # Main server file
│   ├── seed.js                  # Database seeding script
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js         # Login page
│   │   │   ├── Signup.js        # Registration page
│   │   │   ├── StudentDashboard.js # Student main page
│   │   │   └── AdvisorDashboard.js # Advisor main page
│   │   ├── components/
│   │   │   ├── ActivityForm.js  # Form for adding activities
│   │   │   ├── ActivityList.js  # Student's activities table
│   │   │   └── PointsCard.js    # Points display card
│   │   ├── context/
│   │   │   └── AuthContext.js   # Auth state management
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── .env
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas cloud)
- Modern web browser

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables** (`.env`)
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ktu-activity
   JWT_SECRET=your_jwt_secret_key_change_in_production
   NODE_ENV=development
   MAX_FILE_SIZE=5242880
   ```

3. **Start MongoDB**
   ```bash
   # If local MongoDB
   mongod
   ```

4. **Seed sample data** (Optional)
   ```bash
   node seed.js
   ```

5. **Start backend server**
   ```bash
   npm run dev
   # or for production
   npm start
   ```

Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

Application opens at `http://localhost:3000`

## 👥 User Roles

### Student
- Register/Login with enrollment ID
- Add activities with certificates
- View submitted activities and their approval status
- Track points across all three groups
- Cannot edit/delete approved activities

### Advisor/Faculty
- View all students on the platform
- Click student to see detailed profile
- View all student activities
- Approve/Reject activities with feedback
- See student point totals and completion status
- Filter activities by status

## 🎓 Points Calculation Engine

The system implements KTU 2024 scheme rules:

### Participation Points (by Group and Level)
```
Level 1 (College):      1 point
Level 2 (Zonal):        5 points
Level 3 (State):       10 points
Level 4 (National):    20 points
Level 5 (International): 40 points
```

### Winner Points
**Individual Events**:
```
1st Place: Same as participation
2nd Place: Slightly less
3rd Place: Further reduced
```

**Group Events**:
```
Lower points compared to individual wins
```

### Constraints
- Maximum 40 points per group counted
- If someone wins, only winner points count (no participation bonus)
- Highest level achievement in a category counts

## 📊 API Documentation

### Authentication
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user (requires token)
```

### Student Activities
```
POST   /api/activities        - Add new activity (with file upload)
GET    /api/activities        - Get all my activities
GET    /api/activities/:id    - Get specific activity
PUT    /api/activities/:id    - Update activity (only if pending)
DELETE /api/activities/:id    - Delete activity (only if pending)
```

### Advisor Functions
```
GET    /api/advisor/students           - Get all students with points
GET    /api/advisor/students/:id       - Get student details
GET    /api/advisor/activities         - Get activities by status
PUT    /api/advisor/activities/:id/approve  - Approve activity
PUT    /api/advisor/activities/:id/reject   - Reject activity
```

## 🔐 Security Features

1. **Password Security**: bcryptjs hashing (10 rounds)
2. **JWT Authentication**: 30-day token expiry
3. **File Validation**: Only PDF/JPG/PNG allowed (5MB limit)
4. **Role-Based Access**: Different permissions for student/advisor
5. **Update Protection**: Cannot modify approved activities
6. **Input Validation**: All fields validated server-side
7. **CORS Protection**: Configured for frontend domain only

## 🎨 UI/UX Features

- **Modern Dashboard Design**: Gradient backgrounds and cards
- **Color Indicators**:
  - 🟢 Green: Requirements met
  - 🔴 Red: Requirements not met
- **Smooth Animations**: Fade-in effects
- **Responsive Layout**: Works on desktop and tablets
- **Loading States**: Visual feedback during operations
- **Toast Notifications**: Success/error messages
- **Sticky Table Headers**: Easy scrolling and reading
- **Search Functionality**: Find students quickly

## 📋 Demo Credentials

After seeding:

**Student**
```
Email: arjun@college.edu
Password: password123
Enrollment: CS001
```

**Advisor**
```
Email: advisor@ktu.edu.in
Password: password123
Department: Computer Science
```

## 🔄 Workflow

### Student Flow
1. Register → Login → Dashboard
2. Click "Add New Activity"
3. Fill form, upload certificate
4. Submit for approval
5. View pending activities
6. Track points until reaching 120+ (40+ per group)

### Advisor Flow
1. Login → Advisor Dashboard
2. View all students list
3. Click student name → See details
4. Review pending activities
5. Approve or Reject with feedback
6. Monitor student progress

## 🐛 Testing

### Test Cases Covered

1. **Authentication**
   - Registration validation
   - Login with correct/incorrect credentials
   - JWT token generation and validation

2. **Activity Management**
   - Add activities with validation
   - File upload handling
   - Points calculation accuracy

3. **Approval Workflow**
   - Approve/reject functionality
   - Status updates
   - Point aggregation

4. **Point Calculation**
   - Group-wise calculation
   - Level-based points
   - Winner vs participation logic
   - Maximum 40 per group

## 🌐 Deployment

### Backend Deployment (Heroku)
```bash
heroku create ktu-activity-api
heroku config:set JWT_SECRET=your_key
heroku config:set MONGODB_URI=your_mongo_atlas_url
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)
```bash
npm run build
# Deploy the build folder
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ktu-activity
JWT_SECRET=change_this_in_production
NODE_ENV=development
MAX_FILE_SIZE=5242880
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 🚧 Known Limitations

1. File storage is local (use cloud storage like AWS S3 for production)
2. No email notifications (can integrate SendGrid/Nodemailer)
3. No admin super-user role (can be added)
4. No activity templates (can be implemented)
5. No bulk import for students (can be added)

## 🔮 Future Enhancements

- [ ] Email notifications on approval/rejection
- [ ] Activity templates for common events
- [ ] Analytics dashboard with charts
- [ ] Bulk student import via CSV
- [ ] Print certificates
- [ ] Mobile app with React Native
- [ ] Activity calendar view
- [ ] Automatic email reminders
- [ ] Two-factor authentication
- [ ] Audit trail logging

## 📞 Support

For issues or questions:
1. Check API responses for error messages
2. Review browser console for frontend errors
3. Check server logs for backend errors
4. Verify MongoDB connection
5. Ensure all required fields are filled

## 📄 License

This project is for educational purposes. Modify as needed for your institution.

## ✅ Compliance

✓ Follows KTU Activity Points Handbook 2024
✓ Implements minimum 120 points requirement
✓ Enforces 40 points per group minimum
✓ Validates all point calculations
✓ Secure authentication and data storage

---

**Built with ❤️ for educational institutions**
