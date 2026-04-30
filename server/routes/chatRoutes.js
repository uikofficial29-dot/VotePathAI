/**
 * @fileoverview Chat API Routes
 * Handles AI chat interactions and conversation history retrieval.
 * @module routes/chatRoutes
 */
const express = require('express');
const { chat, getChatHistory } = require('../controllers/chatController');
const { validateChat } = require('../middleware/validators');
const router = express.Router();

router.post('/', validateChat, chat);
router.get('/:userId/history', getChatHistory);

module.exports = router;
