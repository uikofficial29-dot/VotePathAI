/**
 * @fileoverview Journey API Routes
 * Generates personalized voting journeys based on user profile and state.
 * @module routes/journeyRoutes
 */
const express = require('express');
const { getJourney } = require('../controllers/journeyController');
const router = express.Router();

router.get('/:userId', getJourney);

module.exports = router;
