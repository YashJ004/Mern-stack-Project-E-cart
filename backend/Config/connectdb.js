/**
 * Database connection configuration.
 * Establishes connection to MongoDB using Mongoose.
 */

// Import required modules
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Connects to MongoDB database.
 * @async
 * @function connectDB
 * @returns {Promise<void>} Resolves when connection is successful, exits process on failure.
 */
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using connection string from environment
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // Log successful connection
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log connection error and exit the process
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

// Export the connection function
export default connectDB;
