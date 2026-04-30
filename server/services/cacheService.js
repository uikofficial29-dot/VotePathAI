/**
 * @fileoverview Response Cache Service
 * MD5 hash-based cache with 24-hour TTL, persisted in MongoDB.
 * Reduces redundant AI API calls by caching prompt-response pairs.
 *
 * @module services/cacheService
 */

const crypto = require('crypto');
const ResponseCache = require('../models/ResponseCache');

/**
 * Service for caching AI-generated responses.
 * Uses MD5 hashing of prompt+context as cache keys.
 */
class CacheService {
  /**
   * Generate an MD5 hash key from a prompt and optional context.
   *
   * @param {string} prompt - The AI prompt text
   * @param {string} [context=''] - Additional context for uniqueness
   * @returns {string} 32-character hex hash
   */
  generateHash(prompt, context = '') {
    const content = `${prompt}|${context}`;
    return crypto.createHash('md5').update(content).digest('hex');
  }

  /**
   * Retrieve a cached response by its prompt hash.
   * Only returns entries that haven't expired (TTL: 24 hours).
   *
   * @param {string} promptHash - MD5 hash of the original prompt
   * @returns {Promise<Object|null>} Cached response document or null
   */
  async get(promptHash) {
    try {
      const cached = await ResponseCache.findOne({
        promptHash,
        expiresAt: { $gt: new Date() },
      });
      return cached;
    } catch (error) {
      console.error('Cache read error:', error.message);
      return null;
    }
  }

  /**
   * Store an AI response in the cache with a 24-hour TTL.
   * Uses upsert to avoid duplicate entries.
   *
   * @param {string} promptHash - MD5 hash of the prompt
   * @param {string} response - The AI-generated response text
   * @param {string} provider - AI provider name (gemini, mistral, etc.)
   * @returns {Promise<void>}
   */
  async set(promptHash, response, provider) {
    try {
      await ResponseCache.findOneAndUpdate(
        { promptHash },
        {
          promptHash,
          response,
          provider,
          createdAt: new Date(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
        { upsert: true, new: true }
      );
    } catch (error) {
      console.error('Cache write error:', error.message);
    }
  }

  /**
   * Clear all cached responses.
   *
   * @returns {Promise<void>}
   */
  async clear() {
    try {
      await ResponseCache.deleteMany({});
    } catch (error) {
      console.error('Cache clear error:', error.message);
    }
  }
}

module.exports = new CacheService();
