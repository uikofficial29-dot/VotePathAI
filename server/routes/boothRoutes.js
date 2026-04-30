/**
 * @fileoverview Booth Finder API Routes
 * Returns personalized polling booth guidance based on user location.
 * @module routes/boothRoutes
 */
const express = require('express');
const { getBoothGuide } = require('../controllers/boothController');
const router = express.Router();

router.post('/', getBoothGuide);

module.exports = router;
