/**
 * @fileoverview User API Routes
 * Handles user profile initialization and retrieval operations.
 * @module routes/userRoutes
 */
const express = require('express');
const { initUser, getUser } = require('../controllers/userController');
const router = express.Router();

router.post('/init', initUser);
router.get('/:userId', getUser);

module.exports = router;
