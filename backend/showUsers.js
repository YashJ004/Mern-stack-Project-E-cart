import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './Models/User.js';

dotenv.config();

const showUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Fetch all users
    const users = await User.find().select('-password'); // Exclude password for security

    console.log('📋 Registered Users:');
    console.log('===================');
    if (users.length === 0) {
      console.log('No users found.');
    } else {
      users.forEach((user, index) => {
        console.log(`${index + 1}. Name: ${user.name}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Status: ${user.status}`);
        console.log(`   Phone: ${user.phone || 'N/A'}`);
        console.log(`   Avatar: ${user.avatar || 'N/A'}`);
        console.log(`   Address: ${user.address ? JSON.stringify(user.address, null, 2) : 'N/A'}`);
        console.log('---');
      });
    }

    // Close the connection
    await mongoose.connection.close();
    console.log('✅ Connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

showUsers();
