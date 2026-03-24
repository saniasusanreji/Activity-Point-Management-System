const express = require('express');
const router = express.Router();
const {
  createActivity,
  getStudentActivities,
  getActivity,
  updateActivity,
  deleteActivity,
} = require('../controllers/activityController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/uploadHandler');

// All routes require authentication
router.use(protect);

router.post('/', upload.single('certificate'), createActivity);
router.get('/', getStudentActivities);
router.get('/:id', getActivity);
router.put('/:id', upload.single('certificate'), updateActivity);
router.delete('/:id', deleteActivity);

module.exports = router;
