// ReviewControll.js - Controller for handling product review operations
import Review from '../Models/Review.js'; // Import Review model for database operations
import Product from '../Models/Product.js'; // Import Product model for product-related operations

// Controller class for review operations
class ReviewController {

  // Create a new review for a product
  // POST /api/reviews
  // Requires authentication
  async createReview(req, res) {
    try {
      const { productId, rating, comment, images } = req.body; // Extract review data from request body
      const userId = req.user.id; // Get user ID from authenticated request

      // Check if user already reviewed this product
      const existingReview = await Review.findOne({ product: productId, user: userId }); // Query for existing review
      if (existingReview) {
        return res.status(400).json({ // Return error if review exists
          success: false,
          message: 'You have already reviewed this product'
        });
      }

      // Create new review document
      const review = new Review({
        product: productId, // Set product reference
        user: userId, // Set user reference
        rating: rating, // Set rating value
        comment: comment || '', // Set comment (optional)
        images: images || [] // Set images array (optional)
      });

      await review.save(); // Save review to database

      // Update product's average rating
      const avgRating = await Review.getAverageRating(productId); // Calculate new average rating
      await Product.findByIdAndUpdate(productId, { // Update product with new rating
        averageRating: avgRating.averageRating,
        totalReviews: avgRating.totalReviews
      });

      res.status(201).json({ // Return success response
        success: true,
        message: 'Review created successfully',
        review: review
      });
    } catch (error) {
      console.error('Error creating review:', error); // Log error for debugging
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to create review'
      });
    }
  }

  // Get all reviews for a specific product
  // GET /api/reviews/product/:productId
  // Public route
  async getProductReviews(req, res) {
    try {
      const { productId } = req.params; // Get product ID from URL parameters
      const page = parseInt(req.query.page) || 1; // Get page number from query, default to 1
      const limit = parseInt(req.query.limit) || 10; // Get limit from query, default to 10
      const skip = (page - 1) * limit; // Calculate skip value for pagination

      // Find reviews for the product, populate user data, sort by creation date
      const reviews = await Review.find({ product: productId, status: 'approved' }) // Find approved reviews
        .populate('user', 'name avatar') // Populate user name and avatar
        .sort({ createdAt: -1 }) // Sort by newest first
        .skip(skip) // Skip for pagination
        .limit(limit); // Limit results

      const totalReviews = await Review.countDocuments({ product: productId, status: 'approved' }); // Count total reviews

      res.status(200).json({ // Return reviews with pagination info
        success: true,
        reviews: reviews,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalReviews / limit),
          totalReviews: totalReviews,
          hasNext: page * limit < totalReviews,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      console.error('Error fetching product reviews:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch reviews'
      });
    }
  }

  // Get a specific review by ID
  // GET /api/reviews/:id
  // Public route
  async getReviewById(req, res) {
    try {
      const { id } = req.params; // Get review ID from URL parameters

      // Find review and populate user and product data
      const review = await Review.findById(id) // Find review by ID
        .populate('user', 'name avatar') // Populate user data
        .populate('product', 'name images'); // Populate product data

      if (!review) { // Check if review exists
        return res.status(404).json({ // Return not found error
          success: false,
          message: 'Review not found'
        });
      }

      res.status(200).json({ // Return review data
        success: true,
        review: review
      });
    } catch (error) {
      console.error('Error fetching review:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch review'
      });
    }
  }

  // Update a review (only by the review author)
  // PUT /api/reviews/:id
  // Requires authentication
  async updateReview(req, res) {
    try {
      const { id } = req.params; // Get review ID from URL
      const { rating, comment, images } = req.body; // Get update data from body
      const userId = req.user.id; // Get user ID from auth

      // Find review and check ownership
      const review = await Review.findOne({ _id: id, user: userId }); // Find review by ID and user
      if (!review) { // Check if review exists and user owns it
        return res.status(404).json({ // Return not found or unauthorized
          success: false,
          message: 'Review not found or you do not have permission to update it'
        });
      }

      // Update review fields
      review.rating = rating || review.rating; // Update rating if provided
      review.comment = comment !== undefined ? comment : review.comment; // Update comment if provided
      review.images = images !== undefined ? images : review.images; // Update images if provided
      review.updatedAt = Date.now(); // Update timestamp

      await review.save(); // Save updated review

      // Update product's average rating
      const avgRating = await Review.getAverageRating(review.product); // Recalculate average
      await Product.findByIdAndUpdate(review.product, { // Update product rating
        averageRating: avgRating.averageRating,
        totalReviews: avgRating.totalReviews
      });

      res.status(200).json({ // Return success response
        success: true,
        message: 'Review updated successfully',
        review: review
      });
    } catch (error) {
      console.error('Error updating review:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to update review'
      });
    }
  }

  // Delete a review (by author or admin)
  // DELETE /api/reviews/:id
  // Requires authentication
  async deleteReview(req, res) {
    try {
      const { id } = req.params; // Get review ID
      const userId = req.user.id; // Get user ID
      const userRole = req.user.role; // Get user role

      // Find review
      const review = await Review.findById(id); // Find review by ID
      if (!review) { // Check if review exists
        return res.status(404).json({ // Return not found
          success: false,
          message: 'Review not found'
        });
      }

      // Check if user can delete (author or admin)
      if (review.user.toString() !== userId && userRole !== 'admin') { // Check permissions
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'You do not have permission to delete this review'
        });
      }

      const productId = review.product; // Store product ID for rating update
      await Review.findByIdAndDelete(id); // Delete the review

      // Update product's average rating
      const avgRating = await Review.getAverageRating(productId); // Recalculate average
      await Product.findByIdAndUpdate(productId, { // Update product rating
        averageRating: avgRating.averageRating,
        totalReviews: avgRating.totalReviews
      });

      res.status(200).json({ // Return success response
        success: true,
        message: 'Review deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting review:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to delete review'
      });
    }
  }

  // Get reviews by user
  // GET /api/reviews/user/:userId
  // Requires authentication (users can only see their own reviews)
  async getUserReviews(req, res) {
    try {
      const { userId } = req.params; // Get user ID from URL
      const currentUserId = req.user.id; // Get current user ID
      const currentUserRole = req.user.role; // Get current user role

      // Check if user can view these reviews
      if (userId !== currentUserId && currentUserRole !== 'admin') { // Check permissions
        return res.status(403).json({ // Return forbidden
          success: false,
          message: 'You can only view your own reviews'
        });
      }

      // Find user's reviews
      const reviews = await Review.find({ user: userId }) // Find reviews by user
        .populate('product', 'name images price') // Populate product data
        .sort({ createdAt: -1 }); // Sort by newest first

      res.status(200).json({ // Return user's reviews
        success: true,
        reviews: reviews
      });
    } catch (error) {
      console.error('Error fetching user reviews:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch user reviews'
      });
    }
  }

  // Get average rating for a product
  // GET /api/reviews/product/:productId/average
  // Public route
  async getProductAverageRating(req, res) {
    try {
      const { productId } = req.params; // Get product ID

      const avgRating = await Review.getAverageRating(productId); // Calculate average rating

      res.status(200).json({ // Return average rating
        success: true,
        averageRating: avgRating.averageRating,
        totalReviews: avgRating.totalReviews
      });
    } catch (error) {
      console.error('Error fetching average rating:', error); // Log error
      res.status(500).json({ // Return server error
        success: false,
        message: 'Failed to fetch average rating'
      });
    }
  }
}

// Export the controller instance
const reviewController = new ReviewController();
export default reviewController; // Export singleton instance
