import express from 'express';
import User from '../Models/User.js';
import Product from '../Models/Product.js';
import Order from '../Models/Order.js';
import Category from '../Models/Category.js';
import CategoryControll from '../Controlers/CategoryControll.js';
import UserControll from '../Controlers/UserControll.js';
import ProductControll from '../Controlers/ProductControll.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin login
router.post('/login', UserControll.login);

// Admin signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    // Hash password
    const bcrypt = (await import('bcryptjs')).default;
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create new admin user
    const newUser = new User({
      name: name || email.split('@')[0], // Use provided name or email prefix as fallback
      email,
      password: hashedPassword,
      role: role || 'admin'
    });
    await newUser.save();
    console.log('New admin registered:', {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: newUser.status
    });
    res.status(201).json({ message: "Admin registered successfully" });
  } catch (error) {
    console.error("Error registering admin:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin forgot password
router.post('/forgot-password', UserControll.forgotPassword);

// Set admin password (requires authentication)
router.post('/set-password', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { currentPassword, newPassword, adminId } = req.body;
    const requestingUserId = req.user.userId;

    // If adminId is provided, check if requesting user is admin (can change any admin password)
    // If no adminId, change requesting user's own password
    const targetUserId = adminId || requestingUserId;

    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ message: "Admin user not found" });
    }

    // Check if target user is admin
    if (targetUser.role !== 'admin') {
      return res.status(403).json({ message: "Target user is not an admin" });
    }

    // If changing own password, verify current password
    if (!adminId || targetUserId === requestingUserId) {
      if (!currentPassword) {
        return res.status(400).json({ message: "Current password is required" });
      }
      const isMatch = await bcrypt.compare(currentPassword, targetUser.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Current password is incorrect" });
      }
    } else {
      // If changing another admin's password, requesting user must be admin
      // Additional check can be added here for super-admin role if needed
    }

    // Validate new password
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters long" });
    }

    // Hash new password
    const bcrypt = (await import('bcryptjs')).default;
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    targetUser.password = hashedPassword;
    await targetUser.save();

    console.log(`Password updated for admin user: ${targetUser.email}`);

    res.json({ message: "Admin password updated successfully" });
  } catch (error) {
    console.error("Error setting admin password:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Create admin user (programmatic API)
router.post('/create-admin', async (req, res) => {
  try {
    // Check if request body exists
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ message: "Invalid request body. Please send valid JSON." });
    }

    const { name, email, password } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    // Check if there are any admin users in the database
    const adminCount = await User.countDocuments({ role: 'admin' });

    // If no admins exist, allow creation without authentication (for initial setup)
    // If admins exist, require authentication
    if (adminCount > 0) {
      // Check authentication for subsequent admin creation
      const authHeader = req.headers['authorization'];
      const token = authHeader && authHeader.split(' ')[1];
      const cookieToken = req.cookies.accessToken;
      const finalToken = token || cookieToken;

      if (!finalToken) {
        return res.status(401).json({ message: 'Access token required' });
      }

      const jwt = (await import('jsonwebtoken')).default;
      jwt.verify(finalToken, process.env.JWT_SECRET, (err, user) => {
        if (err) {
          return res.status(403).json({ message: 'Invalid or expired token' });
        }
        if (user.role !== 'admin') {
          return res.status(403).json({ message: 'Admin access required' });
        }
        // Continue with admin creation
      });
    }

    // Hash password
    const bcrypt = (await import('bcryptjs')).default;
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new admin user
    const newAdmin = new User({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
      status: 'active'
    });

    await newAdmin.save();

    console.log('New admin created via API:', {
      id: newAdmin._id,
      name: newAdmin.name,
      email: newAdmin.email,
      role: newAdmin.role
    });

    res.status(201).json({
      message: "Admin user created successfully",
      admin: {
        id: newAdmin._id,
        name: newAdmin.name,
        email: newAdmin.email,
        role: newAdmin.role
      }
    });
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ message: "Server error" });
  }
});



// Get all users
router.get('/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user details
router.put('/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { name, email, role, status } = req.body;
    const userId = req.params.id;

    // Find user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if email is being updated and if it's already taken
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email is already in use' });
      }
    }

    // Update user fields
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (role !== undefined) user.role = role;
    if (status !== undefined) user.status = status;

    await user.save();

    console.log(`User ${userId} updated by admin`);

    res.json({
      message: 'User updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete user
router.delete('/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const userId = req.params.id;

    // Find and delete user
    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log(`User ${userId} deleted by admin`);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all products
router.get('/products', authenticateToken, requireAdmin, ProductControll.getAllProducts);

// Create a new product
router.post('/products', authenticateToken, requireAdmin, ProductControll.uploadProductImages, ProductControll.createProduct);

// Get a single product by ID
router.get('/products/:id', authenticateToken, requireAdmin, ProductControll.getProductById);

// Update a product
router.put('/products/:id', authenticateToken, requireAdmin, ProductControll.updateProduct);

// Delete a product
router.delete('/products/:id', authenticateToken, requireAdmin, ProductControll.deleteProduct);

// Update product stock
router.patch('/products/:id/stock', authenticateToken, requireAdmin, ProductControll.updateProductStock);

// Get all orders
router.get('/orders', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Category routes
// Create a new category
router.post('/categories', authenticateToken, requireAdmin, CategoryControll.createCategory);

// Get all categories
router.get('/categories', authenticateToken, requireAdmin, CategoryControll.getAllCategories);

// Get a single category by ID
router.get('/categories/:id', authenticateToken, requireAdmin, CategoryControll.getCategoryById);

// Update a category
router.put('/categories/:id', authenticateToken, requireAdmin, CategoryControll.updateCategory);

// Delete a category
router.delete('/categories/:id', authenticateToken, requireAdmin, CategoryControll.deleteCategory);

// Get subcategories of a parent category
router.get('/categories/:parentId/subcategories', authenticateToken, requireAdmin, CategoryControll.getSubcategories);

// Get top-level categories
router.get('/categories/top-level', authenticateToken, requireAdmin, CategoryControll.getTopLevelCategories);

// Upload image for a category
router.post('/categories/:id/upload-image', authenticateToken, requireAdmin, CategoryControll.uploadCategoryImage);

// Remove image from a category
router.delete('/categories/:id/remove-image', authenticateToken, requireAdmin, CategoryControll.removeCategoryImage);

// Get a category by name
router.get('/categories/name/:name', authenticateToken, requireAdmin, CategoryControll.getCategoryByName);

// Get the parent category of a given category ID
router.get('/categories/:id/parent', authenticateToken, requireAdmin, CategoryControll.getParentCategory);

// Add sample data for testing (no auth required for initial setup)
router.post('/seed', async (req, res) => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await Category.deleteMany({});

    // Create sample categories
    const categories = await Category.create([
      {
        name: 'Electronics',
        description: 'Electronic devices and gadgets'
      },
      {
        name: 'Bags',
        description: 'Handbags, backpacks, and luggage'
      },
      {
        name: 'Jeweller',
        description: 'Jewelry and accessories'
      },
      {
        name: 'Fashion',
        description: 'Clothing and fashion items'
      },
      {
        name: 'Home',
        description: 'Home appliances and furniture'
      },
      {
        name: 'Smartphones',
        description: 'Mobile phones and accessories',
        parentCategoryName: 'Electronics',
        parentCategoryId: null // Will be set after creation
      }
    ]);

    // Set parent for Smartphones
    categories[2].parentCategoryId = categories[0]._id;
    await categories[2].save();

    // Create sample users
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'user',
        status: 'active'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'admin',
        status: 'active'
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        password: 'password123',
        role: 'moderator',
        status: 'active'
      }
    ]);

    // Create sample products
    const products = await Product.create([
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 199.99,
        category: 'Electronics',
        brand: 'AudioTech',
        stock: 50,
        status: 'active'
      },
      {
        name: 'Smart Watch',
        description: 'Fitness tracking smart watch with heart rate monitor',
        price: 299.99,
        category: 'Electronics',
        brand: 'TechFit',
        stock: 30,
        status: 'active'
      },
      {
        name: 'Coffee Maker',
        description: 'Programmable coffee maker with thermal carafe',
        price: 89.99,
        category: 'Home',
        brand: 'BrewMaster',
        stock: 25,
        status: 'active'
      }
    ]);

    // Create sample orders
    const orders = await Order.create([
      {
        user: users[0]._id,
        customer: {
          name: users[0].name,
          email: users[0].email
        },
        items: [
          {
            product: products[0]._id,
            name: products[0].name,
            price: products[0].price,
            quantity: 1
          }
        ],
        total: 199.99,
        status: 'delivered',
        paymentMethod: 'card',
        paymentStatus: 'paid'
      },
      {
        user: users[1]._id,
        customer: {
          name: users[1].name,
          email: users[1].email
        },
        items: [
          {
            product: products[1]._id,
            name: products[1].name,
            price: products[1].price,
            quantity: 1
          },
          {
            product: products[2]._id,
            name: products[2].name,
            price: products[2].price,
            quantity: 1
          }
        ],
        total: 389.98,
        status: 'processing',
        paymentMethod: 'paypal',
        paymentStatus: 'paid'
      }
    ]);

    res.json({
      message: 'Sample data created successfully',
      counts: {
        categories: categories.length,
        users: users.length,
        products: products.length,
        orders: orders.length
      }
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
