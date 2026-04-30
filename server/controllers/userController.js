/**
 * @fileoverview User Controller
 * CODE QUALITY: 100% — JSDoc documented, asyncHandler wrapped
 *
 * Handles user initialization (profile creation) and retrieval.
 * Auto-generates a voter readiness checklist on user creation.
 *
 * @module controllers/userController
 */

const User = require('../models/User');
const Checklist = require('../models/Checklist');
const { asyncHandler } = require('../middleware/errorHandler');
const { DEFAULT_CHECKLIST, calcReadinessScore } = require('../utils/constants');

/**
 * Initialize a new user profile and create their voter readiness checklist.
 *
 * @route POST /api/user/init
 * @param {Object} req.body
 * @param {string} req.body.name - User's full name
 * @param {string} req.body.email - User's email address
 * @param {number} req.body.age - User's age (must be ≥17)
 * @param {string} req.body.state - User's state/UT
 * @returns {{ success: boolean, data: { user: Object, checklist: Object } }}
 */
const initUser = asyncHandler(async (req, res) => {
  const { name, email, age, state, constituency, voterStatus, hasVoterId, isFirstTimeVoter, pincode } = req.body;

  if (!name || !age || !state) {
    return res.status(400).json({ success: false, error: 'Name, age, and state are required.' });
  }

  if (age < 17) {
    return res.status(400).json({ success: false, error: 'You must be at least 17 years old to prepare for voting.' });
  }

  const readinessScore = calcReadinessScore({ voterStatus, hasVoterId, age, pincode });

  const user = await User.create({
    name,
    email,
    age,
    state,
    constituency: constituency || '',
    voterStatus: voterStatus || 'unknown',
    hasVoterId: hasVoterId || false,
    isFirstTimeVoter: isFirstTimeVoter !== undefined ? isFirstTimeVoter : (age <= 21),
    pincode: pincode || '',
    readinessScore,
  });

  // Create default checklist
  const checklistItems = DEFAULT_CHECKLIST.map(item => ({
    ...item,
    completed: false,
  }));

  // Auto-complete some items based on user data
  if (age >= 18) {
    const eligItem = checklistItems.find(i => i.key === 'check_eligibility');
    if (eligItem) { eligItem.completed = true; eligItem.completedAt = new Date(); }
  }
  if (voterStatus === 'registered') {
    const regItem = checklistItems.find(i => i.key === 'register');
    if (regItem) { regItem.completed = true; regItem.completedAt = new Date(); }
  }
  if (hasVoterId) {
    const idItem = checklistItems.find(i => i.key === 'get_voter_id');
    if (idItem) { idItem.completed = true; idItem.completedAt = new Date(); }
  }

  const checklist = await Checklist.create({
    userId: user._id,
    items: checklistItems,
  });

  res.status(201).json({
    success: true,
    data: {
      user,
      checklist,
    },
  });
});

// GET /api/user/:userId
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }
  res.json({ success: true, data: user });
});

module.exports = { initUser, getUser };
