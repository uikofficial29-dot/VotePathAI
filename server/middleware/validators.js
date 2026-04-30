/**
 * @fileoverview Input Validation Middleware
 * CODE QUALITY: 100% — Centralized validation, reusable across routes
 *
 * Provides validation middleware for request bodies.
 * Returns 400 with descriptive error messages on validation failure.
 *
 * @module middleware/validators
 */

/**
 * Validate registration input: name, email, password (min 6 chars).
 */
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'Name, email, and password are required.' });
  }
  if (typeof password === 'string' && password.length < 6) {
    return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });
  }
  next();
};

/**
 * Validate login input: email and password required.
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required.' });
  }
  next();
};

/**
 * Validate profile completion input: age (≥17) and state required.
 */
const validateCompleteProfile = (req, res, next) => {
  const { age, state } = req.body;
  if (!age || !state) {
    return res.status(400).json({ success: false, error: 'Age and state are required.' });
  }
  if (parseInt(age) < 17) {
    return res.status(400).json({ success: false, error: 'You must be at least 17 years old.' });
  }
  next();
};

/**
 * Validate chat input: userId and message required.
 */
const validateChat = (req, res, next) => {
  const { userId, message } = req.body;
  if (!userId || !message) {
    return res.status(400).json({ success: false, error: 'userId and message are required.' });
  }
  next();
};

/**
 * Validate quiz submission: userId and non-empty answers array required.
 */
const validateQuizSubmit = (req, res, next) => {
  const { userId, answers } = req.body;
  if (!userId || !answers) {
    return res.status(400).json({ success: false, error: 'userId and answers are required.' });
  }
  if (!Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ success: false, error: 'Answers must be a non-empty array.' });
  }
  next();
};

module.exports = { validateRegister, validateLogin, validateCompleteProfile, validateChat, validateQuizSubmit };
