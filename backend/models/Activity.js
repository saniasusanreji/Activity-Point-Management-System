const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide activity title'],
      trim: true,
    },
    group: {
      type: Number,
      enum: [1, 2, 3],
      required: [true, 'Please select activity group'],
    },
    category: {
      type: String,
      required: [true, 'Please select category'],
    },
    level: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      required: [true, 'Please select level'],
    },
    participationType: {
      type: String,
      enum: ['Participation', 'Winner (1st)', 'Winner (2nd)', 'Winner (3rd)'],
      required: [true, 'Please select participation type'],
    },
    eventType: {
      type: String,
      enum: ['Individual', 'Group'],
      required: [true, 'Please select event type'],
    },
    points: {
      type: Number,
      default: 0,
    },
    certificatePath: {
      type: String,
      required: [true, 'Please upload a certificate'],
    },
    certificateOriginalName: {
      type: String,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    rejectionReason: {
      type: String,
      default: null,
    },
    description: {
      type: String,
    },
    eventDate: {
      type: Date,
      required: [true, 'Please provide event date'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Activity', activitySchema);
