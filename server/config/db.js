/**
 * @fileoverview MongoDB Connection Configuration
 * Connects to MongoDB Atlas using the MONGODB_URI environment variable.
 * Exits the process on connection failure to prevent silent errors.
 *
 * @module config/db
 */

const mongoose = require('mongoose');

/**
 * Establish a connection to MongoDB Atlas.
 * Logs success or exits the process with code 1 on failure.
 *
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
