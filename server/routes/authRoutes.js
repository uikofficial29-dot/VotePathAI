/**
 * @fileoverview Authentication API Routes
 * Handles user registration, login, Google OAuth, and profile management.
 * @module routes/authRoutes
 */
const express = require('express');
const { register, login, googleAuth, completeProfile, getMe, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validateRegister, validateLogin, validateCompleteProfile } = require('../middleware/validators');
const router = express.Router();

// Public routes
router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/google', googleAuth);

// Protected routes
router.get('/me', protect, getMe);
router.put('/complete-profile', protect, validateCompleteProfile, completeProfile);
router.put('/update-profile', protect, updateProfile);

module.exports = router;
