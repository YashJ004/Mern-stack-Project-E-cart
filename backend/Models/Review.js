// Review.js - Mongoose model for product reviews and ratings
import mongoose from 'mongoose'; // Import mongoose for MongoDB object modeling

// Define the review schema with validation and structure
const reviewSchema = new mongoose.Schema({
  // Reference to the product being reviewed (required)
  product: {
    type: mongoose.Schema.Types.ObjectId, // ObjectId reference to Product model
    ref: 'Product', // Reference to Product collection
    required: true // Must be provided when creating a review
  },
  // Reference to the user who wrote the review (required)
  user: {
    type: mongoose.Schema.Types.ObjectId, // ObjectId reference to User model
    ref: 'User', // Reference to User collection
    required: true // Must be provided when creating a review
  },
  // Rating given by the user (required, between 1 and 5)
  rating: {
    type: Number, // Numeric type for rating
    required: true, // Must be provided
    min: 1, // Minimum value of 1
    max: 5 // Maximum value of 5
  },
  // Text content of the review (optional)
  comment: {
    type: String, // String type for review text
    trim: true, // Remove whitespace from beginning and end
    maxlength: 1000 // Maximum length of 1000 characters
  },
  // Array of image URLs for review photos (optional)
  images: [{
    type: String // Array of strings for image URLs
  }],
  // Status of the review (defaults to 'pending')
  status: {
    type: String, // String type for status
    enum: ['pending', 'approved', 'rejected'], // Only these values allowed
    default: 'approved' // Default to approved for simplicity
  },
  // Timestamp when the review was created
  createdAt: {
    type: Date, // Date type
    default: Date.now // Default to current timestamp
  },
  // Timestamp when the review was last updated
  updatedAt: {
    type: Date, // Date type
    default: Date.now // Default to current timestamp
  }
});

// Pre-save middleware to update the updatedAt field
reviewSchema.pre('save', function(next) {
  this.updatedAt = Date.now(); // Set updatedAt to current time before saving
  next(); // Call next middleware
});

// Compound index to ensure one review per user per product
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

// Static method to calculate average rating for a product
reviewSchema.statics.getAverageRating = async function(productId) {
  // Aggregate pipeline to calculate average rating
  const result = await this.aggregate([
    { $match: { product: productId, status: 'approved' } }, // Match approved reviews for the product
    {
      $group: {
        _id: '$product', // Group by product
        averageRating: { $avg: '$rating' }, // Calculate average rating
        totalReviews: { $sum: 1 } // Count total reviews
      }
    }
  ]);
  return result[0] || { averageRating: 0, totalReviews: 0 }; // Return result or default values
};

// Export the Review model
const Review = mongoose.model('Review', reviewSchema); // Create model from schema
export default Review; // Export for use in other files
