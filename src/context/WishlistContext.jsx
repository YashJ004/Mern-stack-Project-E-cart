// WishlistContext.jsx - Context for managing user wishlist functionality
import React, { createContext, useContext, useState, useEffect } from 'react'; // Import React hooks for state management
import { useAuth } from './AuthContext'; // Import useAuth hook to access user authentication state
import { toast } from 'react-hot-toast'; // Import toast for user notifications

// Create WishlistContext to provide wishlist state and functions to components
const WishlistContext = createContext();

// Custom hook to use WishlistContext, throws error if used outside provider
export const useWishlist = () => {
  const context = useContext(WishlistContext); // Get context value
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider'); // Error if not wrapped in provider
  }
  return context; // Return context value
};

// WishlistProvider component to wrap app and provide wishlist functionality
export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]); // State to store wishlist items array
  const { user } = useAuth(); // Get current user from AuthContext

  // Load wishlist from localStorage on component mount or user change
  useEffect(() => {
    if (user) { // Only load if user is logged in
      const savedWishlist = localStorage.getItem(`wishlist_${user.id}`); // Get user-specific wishlist from localStorage
      if (savedWishlist) { // If wishlist exists in localStorage
        setWishlistItems(JSON.parse(savedWishlist)); // Parse and set wishlist items
      }
    } else { // If no user, clear wishlist
      setWishlistItems([]); // Reset wishlist to empty array
    }
  }, [user]); // Dependency on user to reload when user changes

  // Save wishlist to localStorage whenever wishlistItems change
  useEffect(() => {
    if (user && wishlistItems.length >= 0) { // Only save if user exists and wishlist is initialized
      localStorage.setItem(`wishlist_${user.id}`, JSON.stringify(wishlistItems)); // Save wishlist as JSON string
    }
  }, [wishlistItems, user]); // Dependencies on wishlistItems and user

  // Function to add item to wishlist
  const addToWishlist = (product) => {
    if (!user) { // Check if user is logged in
      toast.error('Please login to add items to wishlist'); // Show error toast if not logged in
      return; // Exit function
    }
    const existingItem = wishlistItems.find(item => item._id === product._id); // Check if product already in wishlist
    if (!existingItem) { // If not in wishlist
      setWishlistItems([...wishlistItems, product]); // Add product to wishlist array
      toast.success('Added to wishlist'); // Show success toast
    } else { // If already in wishlist
      toast.info('Item already in wishlist'); // Show info toast
    }
  };

  // Function to remove item from wishlist
  const removeFromWishlist = (productId) => {
    setWishlistItems(wishlistItems.filter(item => item._id !== productId)); // Filter out item with matching ID
    toast.success('Removed from wishlist'); // Show success toast
  };

  // Function to check if item is in wishlist
  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item._id === productId); // Return true if product ID exists in wishlist
  };

  // Function to clear entire wishlist
  const clearWishlist = () => {
    setWishlistItems([]); // Reset wishlist to empty array
    toast.success('Wishlist cleared'); // Show success toast
  };

  // Function to get total number of items in wishlist
  const getWishlistCount = () => {
    return wishlistItems.length; // Return length of wishlist array
  };

  // Context value object containing state and functions
  const value = {
    wishlistItems, // Array of wishlist items
    addToWishlist, // Function to add item
    removeFromWishlist, // Function to remove item
    isInWishlist, // Function to check if item is in wishlist
    clearWishlist, // Function to clear wishlist
    getWishlistCount, // Function to get count
  };

  // Return provider with value and children
  return (
    <WishlistContext.Provider value={value}>
      {children} {/* Render child components */}
    </WishlistContext.Provider>
  );
};
