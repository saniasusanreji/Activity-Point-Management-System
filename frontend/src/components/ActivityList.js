import React from 'react';
import { FiBriefcase, FiDownload, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ActivityList = ({ activities, loading, token, onActivityUpdated }) => {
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

  const handleDelete = async (activityId, status) => {
    if (status !== 'Pending') {
      toast.error('Can only delete pending activities');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this activity?')) return;

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/activities/${activityId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        toast.success('Activity deleted successfully');
        onActivityUpdated();
      } else {
        toast.error('Failed to delete activity');
      }
    } catch (error) {
      toast.error('Error deleting activity');
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-gray-600">Loading activities...</p>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <FiBriefcase size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-600 text-lg">No activities yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Your Activities</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Group</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Level</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Points</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {activities.map((activity) => (
              <tr key={activity._id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{activity.title}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getGroupColor(activity.group)}`}>
                    Group {activity.group}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{activity.category}</td>
                <td className="px-6 py-4 text-sm text-gray-700">Level {activity.level}</td>
                <td className="px-6 py-4 text-center text-sm font-bold text-gray-900">{activity.points}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    {activity.certificatePath && (
                      <a
                        href={activity.certificatePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 transition"
                        title="View Certificate"
                      >
                        <FiDownload size={18} />
                      </a>
                    )}
                    {activity.status === 'Pending' && (
                      <button
                        onClick={() => handleDelete(activity._id, activity.status)}
                        className="text-red-600 hover:text-red-800 transition"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityList;
