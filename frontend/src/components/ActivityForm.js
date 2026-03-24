import React, { useState } from 'react';
import { FiUpload } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ActivityForm = ({ onSuccess, token }) => {
  const [loading, setLoading] = useState(false);
  const [certificateFile, setCertificateFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    group: '1',
    category: 'Sports',
    level: '1',
    participationType: 'Participation',
    eventType: 'Individual',
    description: '',
    eventDate: '',
  });

  const categories = {
    1: ['Sports', 'Art & Culture', 'Literary Activities', 'Career Development'],
    2: ['Seminars & Workshops', 'Paper Presentation', 'Project Based Learning', 'Coding Competition'],
    3: ['Environmental Activities', 'Community Service', 'Social Awareness', 'Disaster Management'],
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'group') {
      setFormData((prev) => ({
        ...prev,
        category: categories[value][0],
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        setCertificateFile(file);
      } else {
        toast.error('Only PDF and image files allowed');
        e.target.value = '';
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!certificateFile) {
      toast.error('Please upload a certificate');
      return;
    }

    if (!formData.eventDate) {
      toast.error('Please select event date');
      return;
    }

    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    data.append('certificate', certificateFile);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/activities', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Activity added successfully!');
        setFormData({
          title: '',
          group: '1',
          category: 'Sports',
          level: '1',
          participationType: 'Participation',
          eventType: 'Individual',
          description: '',
          eventDate: '',
        });
        setCertificateFile(null);
        document.getElementById('certificateInput').value = '';
        onSuccess();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Error adding activity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Activity</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Activity Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., College Football Championship"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>

          {/* Activity Group */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Group *</label>
            <select
              name="group"
              value={formData.group}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="1">Group I - Arts, Sports & Culture</option>
              <option value="2">Group II - Professional Activities</option>
              <option value="3">Group III - Social Service</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {categories[formData.group].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Level of Activity *</label>
            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="1">Level 1 - College</option>
              <option value="2">Level 2 - Zonal</option>
              <option value="3">Level 3 - State</option>
              <option value="4">Level 4 - National</option>
              <option value="5">Level 5 - International</option>
            </select>
          </div>

          {/* Participation Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Participation Type *</label>
            <select
              name="participationType"
              value={formData.participationType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Participation">Participation</option>
              <option value="Winner (1st)">Winner (1st)</option>
              <option value="Winner (2nd)">Winner (2nd)</option>
              <option value="Winner (3rd)">Winner (3rd)</option>
            </select>
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Type *</label>
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="Individual">Individual Event</option>
              <option value="Group">Group Event</option>
            </select>
          </div>

          {/* Event Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Date *</label>
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide details about the activity..."
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Certificate Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Certificate Upload *</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <div className="flex flex-col items-center">
              <FiUpload className="text-gray-400 mb-2" size={32} />
              <p className="text-gray-600 mb-2">Drag and drop or click to select</p>
              <p className="text-sm text-gray-500 mb-4">PDF, JPG, or PNG (Max 5MB)</p>
              <input
                id="certificateInput"
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
              />
              <label
                htmlFor="certificateInput"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer transition"
              >
                Select File
              </label>
              {certificateFile && (
                <p className="mt-3 text-green-600 font-semibold">{certificateFile.name}</p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? 'Adding Activity...' : 'Add Activity'}
        </button>
      </form>
    </div>
  );
};

export default ActivityForm;
