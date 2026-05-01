  // Centralized API calls for admin panel
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

export const api = {
  // Admin authentication
  adminLogin: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  adminSignup: async (data) => {
    const response = await fetch(`${API_BASE_URL}/admin/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Dashboard data
  getUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/users`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  getProducts: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/products`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  getOrders: async () => {
    const response = await fetch(`${API_BASE_URL}/admin/orders`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // User management
  updateUser: async (userId, data) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Product management
  getProductById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },

  addProduct: async (formData) => {
    const headers = { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` };
    // Remove Content-Type header to let browser set it for FormData
    const response = await fetch(`${API_BASE_URL}/admin/products`, {
      method: 'POST',
      headers: headers,
      body: formData
    });
    return response.json();
  },

  updateProduct: async (productId, data) => {
    const response = await fetch(`${API_BASE_URL}/admin/products/${productId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return response.json();
  },

  deleteProduct: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/admin/products/${productId}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return response.json();
  },

  // Order management
  updateOrderStatus: async (orderId, status) => {
    const response = await fetch(`${API_BASE_URL}/admin/orders/${orderId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  // Public API functions (no authentication required)
  // Get all products
  getAllProducts: async () => {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },

// Get a single product by ID (public)
  getPublicProductById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return response.json();
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
    return response.json();
  },

  // Search products
  searchProducts: async (query) => {
    const response = await fetch(`${API_BASE_URL}/products/search?query=${encodeURIComponent(query)}`);
    return response.json();
  },

  // Get all categories
  getAllCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    return response.json();
  },

  // Get top-level categories
  getTopLevelCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/categories/top-level`);
    return response.json();
  },

  // Review functions (require authentication for some)
  getProductReviews: async (productId, page = 1, limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}?page=${page}&limit=${limit}`);
    return response.json();
  },

  getProductAverageRating: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}/average`);
    return response.json();
  },

  createReview: async (reviewData) => {
    const token = localStorage.getItem('token'); // Assuming user token is stored as 'token'
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(reviewData)
    });
    return response.json();
  },

  updateReview: async (reviewId, reviewData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(reviewData)
    });
    return response.json();
  },

  deleteReview: async (reviewId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  },

  getUserReviews: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/reviews/user`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  },

  // Cart functions
  addToCart: async (cartData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cartData)
    });
    return response.json();
  },

  getCart: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/cart`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  },

  updateCartItem: async (itemId, quantity) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/cart/${itemId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ quantity })
    });
    return response.json();
  },

  removeFromCart: async (itemId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/cart/${itemId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  },

  // Wishlist functions
  addToWishlist: async (productId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ productId })
    });
    return response.json();
  },

  getWishlist: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  },

  removeFromWishlist: async (productId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/wishlist/${productId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return response.json();
  }
};
