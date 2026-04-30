/**
 * @fileoverview Firebase Admin SDK Configuration
 * Initializes Firebase Admin for Google OAuth token verification.
 * Supports three initialization modes:
 *   1. GOOGLE_APPLICATION_CREDENTIALS — Full service account (production)
 *   2. FIREBASE_PROJECT_ID — Limited mode (GCP environments)
 *   3. No config — Firebase features disabled gracefully
 *
 * @module config/firebase
 */

const admin = require('firebase-admin');

/** @type {boolean} Whether Firebase Admin SDK was successfully initialized */
let firebaseInitialized = false;

if (!admin.apps.length) {
  try {
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      // Full service account credentials (recommended for production)
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
      firebaseInitialized = true;
      console.log('🔥 Firebase Admin initialized with service account credentials');
    } else if (process.env.FIREBASE_PROJECT_ID) {
      // Project ID only — verifyIdToken may not work without proper credentials
      admin.initializeApp({
        projectId: process.env.FIREBASE_PROJECT_ID,
      });
      firebaseInitialized = true;
      console.log('🔥 Firebase Admin initialized with project ID (limited mode)');
    } else {
      console.warn('⚠️  Firebase Admin not configured — Google Sign-In via Firebase will be disabled');
    }
  } catch (error) {
    console.error('❌ Firebase Admin initialization failed:', error.message);
  }
} else {
  firebaseInitialized = true;
}

module.exports = admin;
module.exports.firebaseInitialized = firebaseInitialized;