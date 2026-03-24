# API DOCUMENTATION
# KTU Activity Point Management System

Base URL: `http://localhost:5000/api`

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "enrollmentId": "CS001",  // Required for students
  "department": ""          // Not required for students
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

---

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "enrollmentId": "CS001"
  }
}
```

---

### 3. Get Current User
**GET** `/auth/me`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

---

## Activity Endpoints

### 1. Create Activity (Student)
**POST** `/activities`

**Request Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Request Parameters (form-data):**
```
- title: "Basketball Championship"
- group: "1"
- category: "Sports"
- level: "2"
- participationType: "Winner (1st)"
- eventType: "Individual"
- description: "Won 1st place in zonal basketball tournament"
- eventDate: "2024-01-15"
- certificate: [File object]
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Activity added successfully",
  "activity": {
    "_id": "507f1f77bcf86cd799439012",
    "studentId": "507f1f77bcf86cd799439011",
    "title": "Basketball Championship",
    "group": 1,
    "category": "Sports",
    "level": 2,
    "participationType": "Winner (1st)",
    "eventType": "Individual",
    "points": 5,
    "certificatePath": "/uploads/certificate-1234567890.pdf",
    "status": "Pending",
    "createdAt": "2024-01-20T10:30:00Z"
  }
}
```

---

### 2. Get Student Activities
**GET** `/activities`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "activities": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Basketball Championship",
      "group": 1,
      "category": "Sports",
      "level": 2,
      "points": 5,
      "status": "Approved",
      "createdAt": "2024-01-20T10:30:00Z"
    }
  ],
  "points": {
    "group1": 5,
    "group2": 0,
    "group3": 0,
    "total": 5
  }
}
```

---

### 3. Get Single Activity
**GET** `/activities/:id`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "activity": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Basketball Championship",
    "group": 1,
    "category": "Sports",
    "level": 2,
    "participationType": "Winner (1st)",
    "points": 5,
    "status": "Approved",
    "certificatePath": "/uploads/certificate-1234567890.pdf"
  }
}
```

---

### 4. Update Activity
**PUT** `/activities/:id`

**Request Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Note:** Can only update activities with status "Pending"

**Request Parameters:**
Same as create activity (all fields optional except those being updated)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Activity updated successfully",
  "activity": { ... }
}
```

---

### 5. Delete Activity
**DELETE** `/activities/:id`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Note:** Can only delete activities with status "Pending"

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Activity deleted successfully"
}
```

---

## Advisor Endpoints

### 1. Get All Students
**GET** `/advisor/students`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 15,
  "students": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "enrollmentId": "CS001",
      "group1": 25,
      "group2": 30,
      "group3": 35,
      "total": 90,
      "isComplete": false
    }
  ]
}
```

---

### 2. Get Student Details
**GET** `/advisor/students/:studentId`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "student": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "enrollmentId": "CS001"
  },
  "points": {
    "group1": 25,
    "group2": 30,
    "group3": 35,
    "total": 90,
    "isComplete": false
  },
  "activities": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Basketball Championship",
      "group": 1,
      "category": "Sports",
      "level": 2,
      "points": 5,
      "status": "Pending"
    }
  ]
}
```

---

### 3. Approve Activity
**PUT** `/advisor/activities/:activityId/approve`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Activity approved successfully",
  "activity": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "Approved",
    "points": 5
  }
}
```

---

### 4. Reject Activity
**PUT** `/advisor/activities/:activityId/reject`

**Request Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "reason": "Certificate is unclear. Please resubmit with better quality."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Activity rejected successfully",
  "activity": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "Rejected",
    "rejectionReason": "Certificate is unclear. Please resubmit with better quality."
  }
}
```

---

### 5. Get Activities by Status
**GET** `/advisor/activities/status/:status`

**Request Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `:status` - "Pending", "Approved", or "Rejected"

**Response (200 OK):**
```json
{
  "success": true,
  "count": 5,
  "activities": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "studentId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "title": "Basketball Championship",
      "group": 1,
      "points": 5,
      "status": "Pending"
    }
  ]
}
```

---

## Error Responses

All errors follow this format:

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**403 Forbidden:**
```json
{
  "success": false,
  "message": "User role is not authorized to access this route"
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Activity not found"
}
```

**500 Server Error:**
```json
{
  "success": false,
  "message": "Server error message"
}
```

---

## Authentication

All endpoints except `/auth/register` and `/auth/login` require a valid JWT token in the Authorization header:

```
Authorization: Bearer {token}
```

Tokens expire in 30 days.

---

## File Upload Rules

- **Allowed formats**: PDF, JPG, PNG
- **Size limit**: 5MB
- **Store location**: `/backend/uploads/`

---

## Rate Limiting

Currently not implemented. For production, add rate limiting to prevent abuse.

---

## Examples

### cURL Request - Create Activity

```bash
curl -X POST http://localhost:5000/api/activities \
  -H "Authorization: Bearer {token}" \
  -F "title=Basketball Championship" \
  -F "group=1" \
  -F "category=Sports" \
  -F "level=2" \
  -F "participationType=Winner (1st)" \
  -F "eventType=Individual" \
  -F "description=Won 1st place" \
  -F "eventDate=2024-01-15" \
  -F "certificate=@/path/to/certificate.pdf"
```

### JavaScript/Fetch Request

```javascript
const formData = new FormData();
formData.append('title', 'Basketball Championship');
formData.append('group', '1');
formData.append('category', 'Sports');
formData.append('level', '2');
formData.append('participationType', 'Winner (1st)');
formData.append('eventType', 'Individual');
formData.append('certificate', certificateFile); // File object

fetch('/api/activities', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
})
.then(res => res.json())
.then(data => console.log(data));
```

---

**API Version:** 1.0
**Last Updated:** 2024
