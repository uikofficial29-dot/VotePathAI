/**
 * @fileoverview Global Error Handler & Async Wrapper
 * Provides centralized error handling for all Express routes.
 * Sanitizes error output in production to prevent information leakage.
 *
 * @module middleware/errorHandler
 */

/**
 * Global Express error handler middleware.
 * In production, returns generic messages for 500 errors (no stack traces).
 * In development, includes full error stack for debugging.
 *
 * @param {Error} err - The error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.message);

  const statusCode = err.statusCode || 500;

  // Sanitize error output in production — never leak internal details
  const isProduction = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    success: false,
    error: isProduction && statusCode === 500
      ? 'An unexpected error occurred. Please try again later.'
      : err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

/**
 * Wrap async route handlers to catch rejected promises.
 * Eliminates the need for try/catch blocks in every controller.
 *
 * @param {Function} fn - Async route handler function
 * @returns {Function} Express middleware that catches async errors
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { errorHandler, asyncHandler };
