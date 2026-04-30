/**
 * @fileoverview Quiz API Routes
 * Serves election knowledge quizzes and processes answer submissions.
 * @module routes/quizRoutes
 */
const express = require('express');
const { getQuiz, submitQuiz } = require('../controllers/quizController');
const { validateQuizSubmit } = require('../middleware/validators');
const router = express.Router();

router.get('/', getQuiz);
router.post('/submit', validateQuizSubmit, submitQuiz);

module.exports = router;
