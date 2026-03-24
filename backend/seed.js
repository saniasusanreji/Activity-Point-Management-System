const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Activity = require('./models/Activity');
const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Activity.deleteMany({});

    console.log('Cleared existing data...');

    // Advisor
    const advisor = await User.create({
      name: 'Dr. Rajesh Kumar',
      email: 'advisor@ktu.edu.in',
      password: 'password123',
      role: 'advisor',
      department: 'Computer Science',
    });

    console.log('Created advisor...');

    // Sample students
    const studentData = [
      { name: 'Arjun Singh', email: 'arjun@college.edu', enrollmentId: 'CS001', password: 'password123' },
      { name: 'Priya Sharma', email: 'priya@college.edu', enrollmentId: 'CS002', password: 'password123' },
      { name: 'Akhil Nair', email: 'akhil@college.edu', enrollmentId: 'CS003', password: 'password123' },
      { name: 'Sneha Patel', email: 'sneha@college.edu', enrollmentId: 'CS004', password: 'password123' },
      { name: 'Rohan Desai', email: 'rohan@college.edu', enrollmentId: 'CS005', password: 'password123' },
      { name: 'Isha Verma', email: 'isha@college.edu', enrollmentId: 'CS006', password: 'password123' },
      { name: 'Nikhil Gupta', email: 'nikhil@college.edu', enrollmentId: 'CS007', password: 'password123' },
      { name: 'Anjali Mishra', email: 'anjali@college.edu', enrollmentId: 'CS008', password: 'password123' },
      { name: 'Vikram Menon', email: 'vikram@college.edu', enrollmentId: 'CS009', password: 'password123' },
      { name: 'Divya Kumar', email: 'divya@college.edu', enrollmentId: 'CS010', password: 'password123' },
      { name: 'Sanjay Rao', email: 'sanjay@college.edu', enrollmentId: 'IT001', password: 'password123' },
      { name: 'Pooja Agarwal', email: 'pooja@college.edu', enrollmentId: 'IT002', password: 'password123' },
      { name: 'Harsh Pandey', email: 'harsh@college.edu', enrollmentId: 'IT003', password: 'password123' },
      { name: 'Neha Kapoor', email: 'neha@college.edu', enrollmentId: 'IT004', password: 'password123' },
      { name: 'Rahul Joshi', email: 'rahul@college.edu', enrollmentId: 'IT005', password: 'password123' },
    ];

    const students = await User.create(
      studentData.map((s) => ({ ...s, role: 'student' }))
    );

    console.log(`Created ${students.length} students...`);

    // Sample activities for first student
    const now = new Date();
    const activities = [
      {
        studentId: students[0]._id,
        title: 'College Football Championship',
        group: 1,
        category: 'Sports',
        level: 1,
        participationType: 'Winner (1st)',
        eventType: 'Individual',
        points: 1,
        certificatePath: '/uploads/sample1.pdf',
        certificateOriginalName: 'certificate1.pdf',
        status: 'Approved',
        description: 'Won 1st place in college basketball tournament',
        eventDate: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
      },
      {
        studentId: students[0]._id,
        title: 'Zonal Science Symposium',
        group: 2,
        category: 'Paper Presentation',
        level: 2,
        participationType: 'Winner (1st)',
        eventType: 'Individual',
        points: 10,
        certificatePath: '/uploads/sample2.pdf',
        certificateOriginalName: 'certificate2.pdf',
        status: 'Approved',
        description: 'Presented research paper on AI',
        eventDate: new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000),
      },
      {
        studentId: students[0]._id,
        title: 'River Cleanup Drive',
        group: 3,
        category: 'Environmental Activities',
        level: 1,
        participationType: 'Participation',
        eventType: 'Group',
        points: 1,
        certificatePath: '/uploads/sample3.pdf',
        certificateOriginalName: 'certificate3.pdf',
        status: 'Approved',
        description: 'Participated in environmental cleanup campaign',
        eventDate: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        studentId: students[1]._id,
        title: 'State Level Coding Contest',
        group: 2,
        category: 'Coding Competition',
        level: 3,
        participationType: 'Winner (2nd)',
        eventType: 'Individual',
        points: 10,
        certificatePath: '/uploads/sample4.pdf',
        certificateOriginalName: 'certificate4.pdf',
        status: 'Pending',
        description: 'Participated in state level coding competition',
        eventDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
    ];

    await Activity.create(activities);
    console.log('Created sample activities...');

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
