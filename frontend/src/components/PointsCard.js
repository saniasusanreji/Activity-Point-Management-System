import React from 'react';
import { FiTrendingUp } from 'react-icons/fi';

const PointsCard = ({ title, points, required, color }) => {
  const percentage = Math.min((points / required) * 100, 100);
  const isComplete = points >= required;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-700 font-semibold text-sm">{title}</h3>
        <FiTrendingUp className={color === 'green' ? 'text-green-600' : 'text-red-600'} size={20} />
      </div>

      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900">{points}</div>
        <p className="text-gray-500 text-sm">Required: {required}</p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${color === 'green' ? 'bg-green-500' : 'bg-red-500'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-3 text-xs">
        <span className={`font-semibold ${isComplete ? 'text-green-600' : 'text-red-600'}`}>
          {isComplete ? '✓ Complete' : `${required - points} more needed`}
        </span>
      </div>
    </div>
  );
};

export default PointsCard;
