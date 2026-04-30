/**
 * @fileoverview Response Cache Model
 * Persists AI-generated responses with MD5 hash keys and 24-hour TTL.
 * Reduces redundant API calls and improves response times.
 *
 * @module models/ResponseCache
 */

const mongoose = require('mongoose');

const responseCacheSchema = new mongoose.Schema({
  promptHash: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  response: {
    type: String,
    required: true,
  },
  provider: {
    type: String,
    enum: ['gemini', 'mistral', 'fallback', 'cache'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 },
  },
});

module.exports = mongoose.model('ResponseCache', responseCacheSchema);
