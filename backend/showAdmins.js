import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './Models/User.js';

dotenv.config();

const showAdmins = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Fetch all admin users
    const admins = await User.find({ role: 'admin' }).select('-password'); // Exclude password for security

    console.log('📋 Registered Admin Users:');
    console.log('==========================');
    if (admins.length === 0) {
      console.log('No admin users found.');
    } else {
      admins.forEach((admin, index) => {
        console.log(`${index + 1}. Name: ${admin.name}`);
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}`);
        console.log(`   Status: ${admin.status}`);
        console.log(`   Phone: ${admin.phone || 'N/A'}`);
        console.log(`   Avatar: ${admin.avatar || 'N/A'}`);
        console.log(`   Address: ${admin.address ? JSON.stringify(admin.address, null, 2) : 'N/A'}`);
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

showAdmins();
