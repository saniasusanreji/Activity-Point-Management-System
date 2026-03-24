const Activity = require('../models/Activity');
const User = require('../models/User');

// @desc   Get all students
// @route  GET /api/advisor/students
// @access Private/Advisor
exports.getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort('name');

    // Calculate points for each student
    const studentsWithPoints = await Promise.all(
      students.map(async (student) => {
        const activities = await Activity.find({ studentId: student._id, status: 'Approved' });

        let groupPoints = { group1: 0, group2: 0, group3: 0 };

        activities.forEach((activity) => {
          if (activity.group === 1) groupPoints.group1 += activity.points;
          else if (activity.group === 2) groupPoints.group2 += activity.points;
          else if (activity.group === 3) groupPoints.group3 += activity.points;
        });

        // Apply group point limits (max 40 per group)
        groupPoints.group1 = Math.min(groupPoints.group1, 40);
        groupPoints.group2 = Math.min(groupPoints.group2, 40);
        groupPoints.group3 = Math.min(groupPoints.group3, 40);

        const total = groupPoints.group1 + groupPoints.group2 + groupPoints.group3;

        return {
          id: student._id,
          name: student.name,
          email: student.email,
          enrollmentId: student.enrollmentId,
          group1: groupPoints.group1,
          group2: groupPoints.group2,
          group3: groupPoints.group3,
          total: total,
          isComplete: total >= 120 && groupPoints.group1 >= 40 && groupPoints.group2 >= 40 && groupPoints.group3 >= 40,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: studentsWithPoints.length,
      students: studentsWithPoints,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get student details with activities
// @route  GET /api/advisor/students/:studentId
// @access Private/Advisor
exports.getStudentDetails = async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId).select('-password');

    if (!student || student.role !== 'student') {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const activities = await Activity.find({ studentId: req.params.studentId }).sort('-createdAt');

    let groupPoints = { group1: 0, group2: 0, group3: 0 };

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

    const total = groupPoints.group1 + groupPoints.group2 + groupPoints.group3;

    res.status(200).json({
      success: true,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        enrollmentId: student.enrollmentId,
      },
      points: {
        ...groupPoints,
        total,
        isComplete: total >= 120 && groupPoints.group1 >= 40 && groupPoints.group2 >= 40 && groupPoints.group3 >= 40,
      },
      activities,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Approve activity
// @route  PUT /api/advisor/activities/:activityId/approve
// @access Private/Advisor
exports.approveActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.activityId, { status: 'Approved', rejectionReason: null }, { new: true });

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Activity approved successfully',
      activity,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Reject activity
// @route  PUT /api/advisor/activities/:activityId/reject
// @access Private/Advisor
exports.rejectActivity = async (req, res) => {
  try {
    const { reason } = req.body;

    const activity = await Activity.findByIdAndUpdate(
      req.params.activityId,
      { status: 'Rejected', rejectionReason: reason || 'No reason provided' },
      { new: true }
    );

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Activity rejected successfully',
      activity,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get activities by status
// @route  GET /api/advisor/activities?status=Pending
// @access Private/Advisor
exports.getActivitiesByStatus = async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};
    if (status) {
      query.status = status;
    }

    const activities = await Activity.find(query).populate('studentId', 'name email enrollmentId').sort('-createdAt');

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
