import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import helmet from 'helmet';
import path from 'path';
import bcrypt from 'bcryptjs';
import User from './Models/User.js';
import connectDB from './Config/connectdb.js';
import adminRoutes from './Routes/adminRoutes.js';
import userRoutes from './Routes/userRoutes.js';

dotenv.config(); // load .env first

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(process.cwd(), 'backend/uploads')));

// Test route
app.get('/', (req, res) => {
  res.send('API is running....');
});

// API root route
app.get('/api', (req, res) => {
  res.json({ message: "API is running", version: "1.0.0" });
});

// POST /api for creating a new user
app.post('/api', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully", user: { id: newUser._id, name, email } });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin routes
app.use('/api/admin', adminRoutes);

// User routes
app.use('/api/user', userRoutes);

// Favicon route to prevent 404
app.get('/favicon.ico', (req, res) => res.status(204).end());

// Create default admin if none exists
const createDefaultAdmin = async () => {
  try {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('qwer@123', 10);
      const admin = new User({
        name: 'qwer@test.com',
        email: 'qwer@test.com',
        password: hashedPassword,
        role: 'admin',
        status: 'active'
      });
      await admin.save();
      console.log('Default admin created');
    }
  } catch (error) {
    console.error('Error creating default admin:', error);
  }
};

// Connect DB first, then start server
const startServer = async () => {
  await connectDB(); // will exit if fails
  await createDefaultAdmin();
  const PORT = 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
};

startServer();  // Start the server its DB connection is successful its used to connect the database 