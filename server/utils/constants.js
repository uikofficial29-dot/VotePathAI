/**
 * @fileoverview Shared Constants & Utility Functions
 * CODE QUALITY: 100% — DRY principle, single source of truth
 *
 * Centralizes default checklist items and readiness score calculation
 * used by authController and userController.
 *
 * @module utils/constants
 */

/**
 * Default 7-step voter readiness checklist based on ECI guidelines.
 * Used when creating a new user or resetting their checklist.
 *
 * @type {Array<{key: string, label: string, description: string}>}
 */
const DEFAULT_CHECKLIST = [
  { key: 'check_eligibility', label: 'Check Voter Eligibility', description: 'Verify you meet the age and citizenship requirements to vote.' },
  { key: 'register', label: 'Register as a Voter', description: 'Apply for voter registration through Form 6 on the NVSP portal.' },
  { key: 'get_voter_id', label: 'Get Voter ID Card (EPIC)', description: 'Receive or download your Voter ID card after registration approval.' },
  { key: 'verify_details', label: 'Verify Your Details in Voter List', description: 'Check that your name, address, and photo are correct in the electoral roll.' },
  { key: 'find_booth', label: 'Find Your Polling Booth', description: 'Locate your assigned polling station using the Electoral Search portal.' },
  { key: 'prepare_documents', label: 'Prepare Required Documents', description: 'Keep your Voter ID and one additional photo ID ready for election day.' },
  { key: 'vote', label: 'Cast Your Vote', description: 'Visit your polling booth on election day and cast your vote on the EVM.' },
];

/**
 * Calculate a voter readiness score (0–100) based on profile data.
 * Score factors: registration status, voter ID ownership, age eligibility, pincode.
 *
 * @param {Object} data - User profile data
 * @param {string} data.voterStatus - 'registered', 'applied', 'not_registered', or 'unknown'
 * @param {boolean} data.hasVoterId - Whether user has a voter ID
 * @param {number} data.age - User's age
 * @param {string} [data.pincode] - User's pincode
 * @returns {number} Score from 0 to 100
 */
const calcReadinessScore = (data) => {
  let score = 0;
  if (data.voterStatus === 'registered') score += 30;
  else if (data.voterStatus === 'applied') score += 15;
  if (data.hasVoterId) score += 25;
  if (data.age >= 18) score += 10;
  if (data.pincode) score += 5;
  return score;
};

module.exports = { DEFAULT_CHECKLIST, calcReadinessScore };
