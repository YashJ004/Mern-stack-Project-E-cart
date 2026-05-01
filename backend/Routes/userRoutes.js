import express from 'express';
import UserControll from '../Controlers/UserControll.js';
import CategoryControll from '../Controlers/CategoryControll.js';
import ProductControll from '../Controlers/ProductControll.js';
import ReviewControll from '../Controlers/ReviewControll.js';
import OrderControll from '../Controlers/OrderControll.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// User registration
router.post('/register', UserControll.register);

// User login
router.post('/login', UserControll.login);

// Refresh access token
router.post('/refresh-token', UserControll.refreshToken);

// Logout user
router.post('/logout', UserControll.logout);

// Send OTP for email verification
router.post('/send-otp', UserControll.sendOtp);

// Verify OTP
router.post('/verify-otp', UserControll.verifyOtp);

// Get user profile (protected route)
router.get('/profile', authenticateToken, UserControll.getProfile);

// Update user profile (protected route)
router.put('/profile', authenticateToken, UserControll.updateProfile);

// Update user details (protected route)
router.put('/update-details', authenticateToken, UserControll.updateUserDetails);

// Change password (protected route)
router.put('/change-password', authenticateToken, UserControll.changePassword);

// Delete user (protected route)
router.delete('/delete', authenticateToken, UserControll.deleteUser);

// Email verification check
router.post('/email-verify', UserControll.emailverify);

// Upload user avatar (protected route)
router.post('/upload-avatar', authenticateToken, UserControll.userAvtarController);

// Remove user avatar (protected route)
router.delete('/remove-avatar', authenticateToken, UserControll.removeAvatarController);

// Forgot password - send OTP
router.post('/forgot-password', UserControll.forgotPassword);

// Reset password using OTP
router.post('/reset-password', UserControll.resetPassword);

// Public category routes (no authentication required)
// Get all categories
router.get('/categories', CategoryControll.getAllCategories);

// Get a single category by ID
router.get('/categories/:id', CategoryControll.getCategoryById);

// Get a category by name
router.get('/categories/name/:name', CategoryControll.getCategoryByName);

// Get subcategories of a parent category
router.get('/categories/:parentId/subcategories', CategoryControll.getSubcategories);

// Get top-level categories
router.get('/categories/top-level', CategoryControll.getTopLevelCategories);

// Get the parent category of a given category ID
router.get('/categories/:id/parent', CategoryControll.getParentCategory);

// Public product routes (no authentication required)
// Get all products
router.get('/products', ProductControll.getAllProducts);

// Get a single product by ID
router.get('/products/:id', ProductControll.getProductById);

// Get products by category
router.get('/products/category/:category', ProductControll.getProductsByCategory);

// Search products
router.get('/products/search', ProductControll.searchProducts);

// Advanced search and filters
router.get('/products/advanced-search', ProductControll.advancedSearchProducts);

// Get filter options
router.get('/products/filters', ProductControll.getProductFilters);

// Review routes (require authentication for creating/updating/deleting)
// Create a new review
router.post('/reviews', authenticateToken, ReviewControll.createReview);

// Get reviews for a specific product
router.get('/reviews/product/:productId', ReviewControll.getProductReviews);

// Get average rating for a product
router.get('/reviews/product/:productId/average', ReviewControll.getProductAverageRating);

// Get a specific review by ID
router.get('/reviews/:id', ReviewControll.getReviewById);

// Update a review (only by author)
router.put('/reviews/:id', authenticateToken, ReviewControll.updateReview);

// Delete a review (by author or admin)
router.delete('/reviews/:id', authenticateToken, ReviewControll.deleteReview);

// Get reviews by user (only own reviews or admin)
router.get('/reviews/user/:userId', authenticateToken, ReviewControll.getUserReviews);

// Order routes (require authentication)
// Create a new order
router.post('/orders', authenticateToken, OrderControll.createOrder);

// Get user's orders
router.get('/orders', authenticateToken, OrderControll.getUserOrders);

// Get a specific order by ID
router.get('/orders/:id', authenticateToken, OrderControll.getOrderById);

// Cancel an order
router.put('/orders/:id/cancel', authenticateToken, OrderControll.cancelOrder);

// Admin routes for orders
// Get all orders (admin only)
router.get('/orders/admin/all', authenticateToken, OrderControll.getAllOrders);

// Update order status (admin only)
router.put('/orders/:id/status', authenticateToken, OrderControll.updateOrderStatus);

// Get order statistics (admin only)
router.get('/orders/admin/stats', authenticateToken, OrderControll.getOrderStats);

export default router;
