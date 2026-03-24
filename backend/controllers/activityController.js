const Activity = require('../models/Activity');
const User = require('../models/User');
const { calculatePoints } = require('../utils/pointCalculator');

// @desc   Add new activity
// @route  POST /api/activities
// @access Private/Student
exports.createActivity = async (req, res) => {
  try {
    const { title, group, category, level, participationType, eventType, description, eventDate } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a certificate' });
    }

    // Validate required fields
    if (!title || !group || !category || !level || !participationType || !eventType) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    // Calculate points
    const activityData = {
      title,
      group: parseInt(group),
      category,
      level: parseInt(level),
      participationType,
      eventType,
    };

    const points = calculatePoints(activityData);

    // Create activity
    const activity = await Activity.create({
      studentId: req.user.id,
      ...activityData,
      points,
      certificatePath: req.file.path,
      certificateOriginalName: req.file.originalname,
      description,
      eventDate: new Date(eventDate),
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Activity added successfully',
      activity,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get all activities for a student
// @route  GET /api/activities
// @access Private/Student
exports.getStudentActivities = async (req, res) => {
  try {
    const activities = await Activity.find({ studentId: req.user.id }).sort('-createdAt');

    // Calculate points by group
    let groupPoints = { group1: 0, group2: 0, group3: 0, total: 0 };

    activities.forEach((activity) => {
      if (activity.status === 'Approved') {
        if (activity.group === 1) groupPoints.group1 += activity.points;
        else if (activity.group === 2) groupPoints.group2 += activity.points;
        else if (activity.group === 3) groupPoints.group3 += activity.points;
      }
    });

    // Apply group point limits (max 40 per group)
    groupPoints.group1 = Math.min(groupPoints.group1, 40);
    groupPoints.group2 = Math.min(groupPoints.group2, 40);
    groupPoints.group3 = Math.min(groupPoints.group3, 40);
    groupPoints.total = groupPoints.group1 + groupPoints.group2 + groupPoints.group3;

    res.status(200).json({
      success: true,
      activities,
      points: groupPoints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get single activity
// @route  GET /api/activities/:id
// @access Private
exports.getActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    // Check if user is owner or admin
    if (activity.studentId.toString() !== req.user.id && req.user.role !== 'advisor') {
      return res.status(403).json({ success: false, message: 'Not authorized to access this activity' });
    }

    res.status(200).json({
      success: true,
      activity,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update activity (only if pending)
// @route  PUT /api/activities/:id
// @access Private/Student
exports.updateActivity = async (req, res) => {
  try {
    let activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    // Check ownership
    if (activity.studentId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this activity' });
    }

    // Cannot update if already approved or rejected
    if (activity.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Cannot update activity that is already approved or rejected' });
    }

    const { title, group, category, level, participationType, eventType, description, eventDate } = req.body;

    const updateData = {
      title,
      group: parseInt(group),
      category,
      level: parseInt(level),
      participationType,
      eventType,
      description,
      eventDate: new Date(eventDate),
    };

    // Recalculate points
    const points = calculatePoints(updateData);
    updateData.points = points;

    if (req.file) {
      updateData.certificatePath = req.file.path;
      updateData.certificateOriginalName = req.file.originalname;
    }

    activity = await Activity.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

    res.status(200).json({
      success: true,
      message: 'Activity updated successfully',
      activity,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Delete activity (only if pending)
// @route  DELETE /api/activities/:id
// @access Private/Student
exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    // Check ownership
    if (activity.studentId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this activity' });
    }

    // Cannot delete if already approved or rejected
    if (activity.status !== 'Pending') {
      return res.status(400).json({ success: false, message: 'Cannot delete activity that is already approved or rejected' });
    }

    await Activity.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Activity deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
