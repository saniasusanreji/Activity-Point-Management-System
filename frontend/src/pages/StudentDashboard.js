import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ActivityForm from '../components/ActivityForm';
import ActivityList from '../components/ActivityList';
import PointsCard from '../components/PointsCard';
import { FiPlus, FiLogOut } from 'react-icons/fi';

const StudentDashboard = () => {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [activities, setActivities] = useState([]);
  const [points, setPoints] = useState({ group1: 0, group2: 0, group3: 0, total: 0 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchActivities();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, navigate]);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/activities', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const data = await response.json();

      if (response.ok) {
        setActivities(data.activities);
        setPoints(data.points);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to fetch activities');
    } finally {
      setLoading(false);
    }
  };

  const handleActivityAdded = () => {
    setShowForm(false);
    fetchActivities();
    toast.success('Activity added successfully!');
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const isComplete = points.total >= 120 && points.group1 >= 40 && points.group2 >= 40 && points.group3 >= 40;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Activity Point Dashboard</h1>
            <p className="text-blue-100">Welcome, {user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Points Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <PointsCard
            title="Total Points"
            points={points.total}
            required={120}
            color={isComplete ? 'green' : 'red'}
          />
          <PointsCard
            title="Group I"
            points={points.group1}
            required={40}
            color={points.group1 >= 40 ? 'green' : 'red'}
          />
          <PointsCard
            title="Group II"
            points={points.group2}
            required={40}
            color={points.group2 >= 40 ? 'green' : 'red'}
          />
          <PointsCard
            title="Group III"
            points={points.group3}
            required={40}
            color={points.group3 >= 40 ? 'green' : 'red'}
          />
        </div>

        {/* Overall Status */}
        <div className={`p-6 rounded-lg text-center ${isComplete ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <p className={`text-lg font-semibold ${isComplete ? 'text-green-700' : 'text-red-700'}`}>
            {isComplete
              ? '✅ You have successfully completed all activity point requirements!'
              : '❌ You need to complete all group requirements (120 total, 40 per group)'}
          </p>
        </div>

        {/* Add Activity Button */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-semibold transition"
          >
            <FiPlus size={20} />
            {showForm ? 'Cancel' : 'Add New Activity'}
          </button>
        </div>

        {/* Form */}
        {showForm && <ActivityForm onSuccess={handleActivityAdded} token={token} />}

        {/* Activities List */}
        <ActivityList activities={activities} loading={loading} token={token} onActivityUpdated={fetchActivities} />
      </div>
    </div>
  );
};

export default StudentDashboard;
