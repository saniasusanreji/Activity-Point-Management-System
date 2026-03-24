const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentDetails,
  approveActivity,
  rejectActivity,
  getActivitiesByStatus,
} = require('../controllers/advisorController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication and advisor role
router.use(protect);
router.use(authorize('advisor'));

router.get('/students', getAllStudents);
router.get('/students/:studentId', getStudentDetails);
router.get('/activities/status/:status', getActivitiesByStatus);
router.put('/activities/:activityId/approve', approveActivity);
router.put('/activities/:activityId/reject', rejectActivity);

module.exports = router;
