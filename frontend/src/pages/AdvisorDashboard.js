import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiLogOut, FiSearch } from 'react-icons/fi';

const AdvisorDashboard = () => {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentActivities, setStudentActivities] = useState([]);
  const [studentDetails, setStudentDetails] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, navigate]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/advisor/students', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.ok) {
        setStudents(data.students);
        setFilteredStudents(data.students);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = students.filter(
      (student) =>
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.enrollmentId?.toLowerCase().includes(term)
    );

    setFilteredStudents(filtered);
  };

  const handleSelectStudent = async (student) => {
    setSelectedStudent(student);

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/advisor/students/${student.id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.ok) {
        setStudentDetails(data.student);
        setStudentActivities(data.activities);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to fetch student details');
    }
  };

  const handleApprove = async (activityId) => {
    try {
      const response = await fetch(`http://127.0.0.1:5000/api/advisor/activities/${activityId}/approve`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        toast.success('Activity approved!');
        handleSelectStudent(selectedStudent);
      } else {
        toast.error('Failed to approve activity');
      }
    } catch (error) {
      toast.error('Error approving activity');
    }
  };

  const handleReject = async (activityId) => {
    const reason = prompt('Rejection reason:');
    if (!reason) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/advisor/activities/${activityId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ reason }),
      });

      if (response.ok) {
        toast.success('Activity rejected!');
        handleSelectStudent(selectedStudent);
      } else {
        toast.error('Failed to reject activity');
      }
    } catch (error) {
      toast.error('Error rejecting activity');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getGroupColor = (group) => {
    switch (group) {
      case 1:
        return 'bg-blue-100 text-blue-800';
      case 2:
        return 'bg-purple-100 text-purple-800';
      case 3:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Advisor Dashboard</h1>
            <p className="text-indigo-100">Welcome, {user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Students ({filteredStudents.length})</h2>
              <div className="relative">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search student..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="overflow-y-auto max-h-[calc(100vh-250px)]">
              {loading ? (
                <div className="p-4 text-center text-gray-600">Loading...</div>
              ) : filteredStudents.length === 0 ? (
                <div className="p-4 text-center text-gray-600">No students found</div>
              ) : (
                filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    onClick={() => handleSelectStudent(student)}
                    className={`p-4 border-b border-gray-200 cursor-pointer transition hover:bg-indigo-50 ${
                      selectedStudent?.id === student.id ? 'bg-indigo-100' : ''
                    }`}
                  >
                    <div className="font-semibold text-gray-900 text-sm">{student.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{student.email}</div>
                    <div className="mt-2 flex justify-between text-xs font-semibold">
                      <span className={student.isComplete ? 'text-green-600' : 'text-red-600'}>
                        {student.total}/120
                      </span>
                      <span
                        className={
                          student.isComplete ? 'text-green-600' : 'text-gray-600'
                        }
                      >
                        {student.isComplete ? '✓' : '○'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Student Details */}
          <div className="lg:col-span-2">
            {!selectedStudent ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <p className="text-gray-600 text-lg">Select a student to view details</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Student Info */}
                <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-indigo-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{studentDetails?.name}</h2>
                      <p className="text-gray-600">{studentDetails?.email}</p>
                      <p className="text-gray-600">{studentDetails?.enrollmentId}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-indigo-600">{selectedStudent.total}</div>
                      <p className="text-gray-600">Total Points</p>
                      <div className="mt-2 text-sm">
                        <p className={selectedStudent.isComplete ? 'text-green-600' : 'text-red-600'}>
                          {selectedStudent.isComplete ? '✓ Complete' : '✗ Incomplete'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Points Breakdown */}
                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="bg-white rounded-lg p-3">
                      <div className="text-xs text-gray-600">Group I</div>
                      <div className={`text-2xl font-bold ${selectedStudent.group1 >= 40 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedStudent.group1}/40
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="text-xs text-gray-600">Group II</div>
                      <div className={`text-2xl font-bold ${selectedStudent.group2 >= 40 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedStudent.group2}/40
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <div className="text-xs text-gray-600">Group III</div>
                      <div className={`text-2xl font-bold ${selectedStudent.group3 >= 40 ? 'text-green-600' : 'text-red-600'}`}>
                        {selectedStudent.group3}/40
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Activities</h3>

                  {studentActivities.length === 0 ? (
                    <p className="text-gray-600">No activities submitted</p>
                  ) : (
                    <div className="space-y-3 max-h-[calc(100vh-550px)] overflow-y-auto">
                      {studentActivities.map((activity) => (
                        <div
                          key={activity._id}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-gray-900">{activity.title}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(activity.status)}`}>
                              {activity.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 mb-3">
                            <div>
                              <span className="font-semibold">Group:</span>{' '}
                              <span className={`px-2 py-1 rounded text-xs ${getGroupColor(activity.group)}`}>
                                Group {activity.group}
                              </span>
                            </div>
                            <div>
                              <span className="font-semibold">Points:</span> {activity.points}
                            </div>
                            <div>
                              <span className="font-semibold">Category:</span> {activity.category}
                            </div>
                            <div>
                              <span className="font-semibold">Level:</span> {activity.level}
                            </div>
                          </div>

                          {activity.status === 'Rejected' && activity.rejectionReason && (
                            <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                              <span className="font-semibold">Reason:</span> {activity.rejectionReason}
                            </div>
                          )}

                          {activity.status === 'Pending' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApprove(activity._id)}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-semibold transition"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(activity._id)}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm font-semibold transition"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvisorDashboard;
