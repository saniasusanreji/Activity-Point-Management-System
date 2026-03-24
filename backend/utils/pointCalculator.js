/**
 * KTU Activity Point Calculator (2024 Scheme)
 * Strictly follows KTU Activity Points Handbook 2024
 */

const POINT_STRUCTURE = {
  // Group I: Arts, Sports & Culture
  1: {
    categories: {
      'Sports': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Art & Culture': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Literary Activities': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Career Development': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
    },
    participationPoints: [1, 5, 10, 20, 40],
    winnerPointsIndividual: [1, 5, 10, 20, 40],
    winnerPointsGroup: [1, 3, 5, 15, 30],
  },
  // Group II: Professional Activities
  2: {
    categories: {
      'Seminars & Workshops': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Paper Presentation': { individual: [2, 10, 20, 40, 40], group: [1, 5, 15, 30, 40] },
      'Project Based Learning': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Coding Competition': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
    },
    participationPoints: [1, 5, 10, 20, 40],
    winnerPointsIndividual: [2, 10, 20, 40, 40],
    winnerPointsGroup: [1, 5, 15, 30, 40],
  },
  // Group III: Social Service
  3: {
    categories: {
      'Environmental Activities': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Community Service': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Social Awareness': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
      'Disaster Management': { individual: [1, 5, 10, 20, 40], group: [1, 3, 5, 15, 30] },
    },
    participationPoints: [1, 5, 10, 20, 40],
    winnerPointsIndividual: [1, 5, 10, 20, 40],
    winnerPointsGroup: [1, 3, 5, 15, 30],
  },
};

const LEVEL_MAPPING = {
  1: 'College',
  2: 'Zonal',
  3: 'State',
  4: 'National',
  5: 'International',
};

const WINNER_POSITION_MAPPING = {
  'Winner (1st)': 0,
  'Winner (2nd)': 1,
  'Winner (3rd)': 2,
  'Participation': -1,
};

/**
 * Calculate points for an activity
 * @param {Object} activity - Activity object
 * @returns {number} Calculated points
 */
const calculatePoints = (activity) => {
  const { group, category, level, participationType, eventType } = activity;

  // Validate inputs
  if (!group || !category || !level || !participationType) {
    return 0;
  }

  try {
    const groupData = POINT_STRUCTURE[group];
    if (!groupData) return 0;

    const categoryData = groupData.categories[category];
    if (!categoryData) return 0;

    const levelIndex = level - 1; // Convert 1-5 to 0-4 index

    let points = 0;

    if (participationType === 'Participation') {
      // Get participation points
      if (eventType === 'Individual') {
        points = categoryData.individual[levelIndex];
      } else {
        points = categoryData.group[levelIndex];
      }
    } else {
      // Winner logic
      if (eventType === 'Individual') {
        points = categoryData.individual[levelIndex];
      } else {
        points = categoryData.group[levelIndex];
      }
    }

    // Ensure points don't exceed 40 per group
    points = Math.min(points, 40);

    return points;
  } catch (error) {
    console.error('Error calculating points:', error);
    return 0;
  }
};

/**
 * Validate if an activity combination is allowed
 * @param {Object} activity - Activity object
 * @returns {Object} Validation result
 */
const validateActivity = (activity) => {
  const { group, category, level, participationType } = activity;

  if (!POINT_STRUCTURE[group]) {
    return { valid: false, message: 'Invalid group selected' };
  }

  const groupData = POINT_STRUCTURE[group];
  if (!groupData.categories[category]) {
    return { valid: false, message: 'Invalid category for selected group' };
  }

  if (level < 1 || level > 5) {
    return { valid: false, message: 'Invalid level (must be 1-5)' };
  }

  if (!participationType.includes('Participation') && !participationType.includes('Winner')) {
    return { valid: false, message: 'Invalid participation type' };
  }

  return { valid: true, message: 'Valid activity' };
};

/**
 * Check if student has met minimum requirements
 * @param {number} totalPoints - Total points
 * @param {Object} groupPoints - Group points breakdown
 * @returns {Object} Validation result
 */
const validateMinimumRequirements = (totalPoints, groupPoints) => {
  const minRequired = 120;
  const minPerGroup = 40;

  const group1Ok = (groupPoints.group1 || 0) >= minPerGroup;
  const group2Ok = (groupPoints.group2 || 0) >= minPerGroup;
  const group3Ok = (groupPoints.group3 || 0) >= minPerGroup;
  const totalOk = totalPoints >= minRequired;

  const isComplete = group1Ok && group2Ok && group3Ok && totalOk;

  return {
    isComplete,
    totalPoints,
    minRequired,
    group1: { points: groupPoints.group1 || 0, required: minPerGroup, met: group1Ok },
    group2: { points: groupPoints.group2 || 0, required: minPerGroup, met: group2Ok },
    group3: { points: groupPoints.group3 || 0, required: minPerGroup, met: group3Ok },
  };
};

/**
 * Get all categories for a group
 * @param {number} group - Group number (1-3)
 * @returns {Array} Array of category names
 */
const getCategoriesForGroup = (group) => {
  const groupData = POINT_STRUCTURE[group];
  if (!groupData) return [];
  return Object.keys(groupData.categories);
};

module.exports = {
  calculatePoints,
  validateActivity,
  validateMinimumRequirements,
  getCategoriesForGroup,
  POINT_STRUCTURE,
  LEVEL_MAPPING,
};
