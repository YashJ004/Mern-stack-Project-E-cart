// OrderControll.js - Controller for handling order operations
import Order from '../Models/Order.js'; // Import Order model for database operations
import Product from '../Models/Product.js'; // Import Product model for stock management
import User from '../Models/User.js'; // Import User model for user data

// Controller class for order operations
class OrderController {

  // Create a new order
  // POST /api/orders
  // Requires authentication
  async createOrder(req, res) {
    try {
      const { items, paymentMethod, shippingAddress, notes } = req.body; // Extract order data from request body
      const userId = req.user.id; // Get user ID from authenticated request

      // Validate items array
      if (!items || !Array.isArray(items) || items.length === 0) { // Check if items are provided
        return res.status(400).json({ // Return error if no items
          success: false,
          message: 'Order must contain at least one item'
        });
      }

      // Validate payment method
      const validPaymentMethods = ['card', 'paypal', 'bank-transfer', 'cash']; // Define valid payment methods
      if (!validPaymentMethods.includes(paymentMethod)) { // Check if payment method is valid
        return res.status(400).json({ // Return error if invalid
          success: false,
          message: 'Invalid payment method'
        });
      }

      // Get user details for customer info
      const user = await User.findById(userId); // Fetch user data
      if (!user) { // Check if user exists
        return res.status(404).json({ // Return error if user not found
          success: false,
          message: 'User not found'
        });
      }

      // Process order items and calculate total
      let total = 0; // Initialize total price
      const orderItems = []; // Array to store processed items

      for (const item of items) { // Loop through each item
        const product = await Product.findById(item.product); // Find product by ID
        if (!product) { // Check if product exists
          return res.status(404).json({ // Return error if product not found
            success: false,
            message: `Product ${item.product} not found`
          });
        }

        // Check stock availability
        if (product.stock < item.quantity) { // Check if enough stock
          return res.status(400).json({ // Return error if insufficient stock
            success: false,
            message: `Insufficient stock for ${product.name}. Available: ${product.stock}`
          });
        }

        // Add item to order
        orderItems.push({ // Push item details
          product: product._id, // Product ID
          name: product.name, // Product name
          price: product.price, // Product price
          quantity: item.quantity // Ordered quantity
        });

        total += product.price * item.quantity; // Add to total
      }

      // Create order document
      const order = new Order({
        user: userId, // Set user reference
        customer: { // Set customer details
          name: user.name,
          email: user.email
        },
        items: orderItems, // Set order items
        total: total, // Set total price
        paymentMethod: paymentMethod, // Set payment method
        shippingAddress: shippingAddress, // Set shipping address
        notes: notes || '' // Set notes (optional)
      });

      await order.save(); // Save order to database

      // Update product stock
      for (const item of orderItems) { // Loop through items to update stock
        await Product.findByIdAndUpdate(item.product, { // Update product stock
          $inc: { stock: -item.quantity } // Decrease stock by ordered quantity
        });
      }

      res.status(201).json({ // Return success response
        success: true,
        message: 'Order created successfully',
        order: order
      });
    } catch (error) {
      console.error('Error creating order:', error); // Log error for debugging
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to create order'
      });
    }
  }

  // Get user's orders
  // GET /api/orders
  // Requires authentication
  async getUserOrders(req, res) {
    try {
      const userId = req.user.id; // Get user ID from auth
      const page = parseInt(req.query.page) || 1; // Get page number, default to 1
      const limit = parseInt(req.query.limit) || 10; // Get limit, default to 10
      const skip = (page - 1) * limit; // Calculate skip for pagination

      // Find orders for the user
      const orders = await Order.find({ user: userId }) // Find orders by user
        .populate('items.product', 'name images') // Populate product details
        .sort({ createdAt: -1 }) // Sort by newest first
        .skip(skip) // Skip for pagination
        .limit(limit); // Limit results

      const totalOrders = await Order.countDocuments({ user: userId }); // Count total orders

      res.status(200).json({ // Return orders with pagination
        success: true,
        orders: orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalOrders / limit),
          totalOrders: totalOrders,
          hasNext: page * limit < totalOrders,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      console.error('Error fetching user orders:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch orders'
      });
    }
  }

  // Get a specific order by ID
  // GET /api/orders/:id
  // Requires authentication
  async getOrderById(req, res) {
    try {
      const { id } = req.params; // Get order ID from URL
      const userId = req.user.id; // Get user ID from auth
      const userRole = req.user.role; // Get user role

      // Find order
      const order = await Order.findById(id) // Find order by ID
        .populate('items.product', 'name images price') // Populate product details
        .populate('user', 'name email'); // Populate user details

      if (!order) { // Check if order exists
        return res.status(404).json({ // Return not found
          success: false,
          message: 'Order not found'
        });
      }

      // Check if user can view this order (owner or admin)
      if (order.user._id.toString() !== userId && userRole !== 'admin') { // Check permissions
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'You do not have permission to view this order'
        });
      }

      res.status(200).json({ // Return order data
        success: true,
        order: order
      });
    } catch (error) {
      console.error('Error fetching order:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch order'
      });
    }
  }

  // Cancel an order
  // PUT /api/orders/:id/cancel
  // Requires authentication
  async cancelOrder(req, res) {
    try {
      const { id } = req.params; // Get order ID
      const userId = req.user.id; // Get user ID

      // Find order
      const order = await Order.findOne({ _id: id, user: userId }); // Find order by ID and user
      if (!order) { // Check if order exists and user owns it
        return res.status(404).json({ // Return not found
          success: false,
          message: 'Order not found'
        });
      }

      // Check if order can be cancelled
      if (!['pending', 'processing'].includes(order.status)) { // Check cancellable status
        return res.status(400).json({ // Return error if not cancellable
          success: false,
          message: 'Order cannot be cancelled at this stage'
        });
      }

      // Update order status to cancelled
      order.status = 'cancelled'; // Set status to cancelled
      order.updatedAt = Date.now(); // Update timestamp
      await order.save(); // Save changes

      // Restore product stock
      for (const item of order.items) { // Loop through items
        await Product.findByIdAndUpdate(item.product, { // Update product stock
          $inc: { stock: item.quantity } // Increase stock by cancelled quantity
        });
      }

      res.status(200).json({ // Return success response
        success: true,
        message: 'Order cancelled successfully',
        order: order
      });
    } catch (error) {
      console.error('Error cancelling order:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to cancel order'
      });
    }
  }

  // Get all orders (admin only)
  // GET /api/orders/admin/all
  // Requires authentication and admin role
  async getAllOrders(req, res) {
    try {
      const userRole = req.user.role; // Get user role

      // Check if user is admin
      if (userRole !== 'admin') { // Check admin permission
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'Admin access required'
        });
      }

      const page = parseInt(req.query.page) || 1; // Get page, default to 1
      const limit = parseInt(req.query.limit) || 20; // Get limit, default to 20
      const status = req.query.status; // Get status filter
      const skip = (page - 1) * limit; // Calculate skip

      // Build query
      let query = {}; // Initialize query
      if (status) { // Add status filter if provided
        query.status = status;
      }

      // Find orders with filters
      const orders = await Order.find(query) // Find orders
        .populate('user', 'name email') // Populate user details
        .populate('items.product', 'name') // Populate product names
        .sort({ createdAt: -1 }) // Sort by newest first
        .skip(skip) // Skip for pagination
        .limit(limit); // Limit results

      const totalOrders = await Order.countDocuments(query); // Count total orders

      res.status(200).json({ // Return orders with pagination
        success: true,
        orders: orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalOrders / limit),
          totalOrders: totalOrders,
          hasNext: page * limit < totalOrders,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      console.error('Error fetching all orders:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch orders'
      });
    }
  }

  // Update order status (admin only)
  // PUT /api/orders/:id/status
  // Requires authentication and admin role
  async updateOrderStatus(req, res) {
    try {
      const { id } = req.params; // Get order ID
      const { status, trackingNumber } = req.body; // Get update data
      const userRole = req.user.role; // Get user role

      // Check if user is admin
      if (userRole !== 'admin') { // Check admin permission
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'Admin access required'
        });
      }

      // Validate status
      const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']; // Define valid statuses
      if (!validStatuses.includes(status)) { // Check if status is valid
        return res.status(400).json({ // Return error if invalid
          success: false,
          message: 'Invalid order status'
        });
      }

      // Find and update order
      const order = await Order.findById(id); // Find order by ID
      if (!order) { // Check if order exists
        return res.status(404).json({ // Return not found
          success: false,
          message: 'Order not found'
        });
      }

      // Update order fields
      order.status = status; // Set new status
      if (trackingNumber) { // Update tracking number if provided
        order.trackingNumber = trackingNumber;
      }
      order.updatedAt = Date.now(); // Update timestamp
      await order.save(); // Save changes

      res.status(200).json({ // Return success response
        success: true,
        message: 'Order status updated successfully',
        order: order
      });
    } catch (error) {
      console.error('Error updating order status:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to update order status'
      });
    }
  }

  // Get order statistics (admin only)
  // GET /api/orders/admin/stats
  // Requires authentication and admin role
  async getOrderStats(req, res) {
    try {
      const userRole = req.user.role; // Get user role

      // Check if user is admin
      if (userRole !== 'admin') { // Check admin permission
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'Admin access required'
        });
      }

      // Get order statistics
      const totalOrders = await Order.countDocuments(); // Count total orders
      const pendingOrders = await Order.countDocuments({ status: 'pending' }); // Count pending orders
      const processingOrders = await Order.countDocuments({ status: 'processing' }); // Count processing orders
      const shippedOrders = await Order.countDocuments({ status: 'shipped' }); // Count shipped orders
      const deliveredOrders = await Order.countDocuments({ status: 'delivered' }); // Count delivered orders
      const cancelledOrders = await Order.countDocuments({ status: 'cancelled' }); // Count cancelled orders

      // Calculate total revenue
      const revenueResult = await Order.aggregate([ // Aggregate pipeline for revenue
        { $match: { paymentStatus: 'paid' } }, // Match paid orders
        { $group: { _id: null, total: { $sum: '$total' } } } // Sum total amounts
      ]);
      const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0; // Get total revenue

      // Get recent orders
      const recentOrders = await Order.find() // Find recent orders
        .populate('user', 'name') // Populate user name
        .sort({ createdAt: -1 }) // Sort by newest first
        .limit(5); // Limit to 5 recent orders

      res.status(200).json({ // Return statistics
        success: true,
        stats: {
          totalOrders: totalOrders,
          pendingOrders: pendingOrders,
          processingOrders: processingOrders,
          shippedOrders: shippedOrders,
          deliveredOrders: deliveredOrders,
          cancelledOrders: cancelledOrders,
          totalRevenue: totalRevenue,
          recentOrders: recentOrders
        }
      });
    } catch (error) {
      console.error('Error fetching order stats:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch order statistics'
      });
    }
  }
}

// Export the controller instance
export default new OrderController(); // Export singleton instance
