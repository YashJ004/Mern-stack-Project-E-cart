// Import necessary React components and libraries
import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Hook for programmatic navigation
import Side from "./Sidebar.jsx/Side.jsx"; // Import the sidebar component
import Typography from "@mui/material/Typography"; // Material-UI typography component
import Breadcrumbs from "@mui/material/Breadcrumbs"; // Material-UI breadcrumbs for navigation
import Link from "@mui/material/Link"; // Material-UI link component
import { Refresh } from "@mui/icons-material"; // Material-UI refresh icon
import { CartContext } from "../../context/CartContext.jsx"; // Import CartContext for cart functionality
import { api } from "../../utils/api.js"; // Import API functions

// Function to handle breadcrumb clicks
function handleClick(event) {
  event.preventDefault();
  console.info("You clicked a breadcrumb.");
}

// Main Productlisting component
const Productlisting = () => {
  // Use cart context to access cart functions
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('Productlisting must be used within a CartProvider');
  }
  const { addToCart } = context;
  // Use navigate hook for programmatic navigation
  const navigate = useNavigate();

  // State for products, loading, and selected category
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Function to fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      let data;
      if (selectedCategory) {
        data = await api.getProductsByCategory(selectedCategory);
      } else {
        data = await api.getAllProducts();
      }
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback to hardcoded data if API fails
      setProducts([
        { _id: 1, name: "Fashion Item 1", price: 29.99, originalPrice: 39.99, rating: 4, images: ["/f1.jpg"], category: "Fashion", description: "Stylish and comfortable fashion item perfect for everyday wear.", stock: 15 },
        { _id: 2, name: "Fashion Item 2", price: 39.99, originalPrice: 49.99, rating: 5, images: ["/f2.jpg"], category: "Fashion", description: "Premium quality fashion piece with modern design.", stock: 8 },
        { _id: 3, name: "Fashion Item 3", price: 19.99, originalPrice: 24.99, rating: 3, images: ["/f3.jpg"], category: "Fashion", description: "Affordable and trendy fashion accessory.", stock: 22 },
        { _id: 4, name: "Fashion Item 4", price: 49.99, originalPrice: 59.99, rating: 4, images: ["/f4.webp"], category: "Fashion", description: "Elegant fashion item for special occasions.", stock: 5 },
        { _id: 5, name: "Electronics Item 1", price: 99.99, originalPrice: 129.99, rating: 5, images: ["/E1.jpg"], category: "Electronics", description: "High-performance electronics device with latest features.", stock: 12 },
        { _id: 6, name: "Electronics Item 2", price: 79.99, originalPrice: 99.99, rating: 4, images: ["/E2.jpg"], category: "Electronics", description: "Reliable electronics gadget for daily use.", stock: 18 },
        { _id: 7, name: "Electronics Item 3", price: 59.99, originalPrice: 74.99, rating: 3, images: ["/E3.jpg"], category: "Electronics", description: "Compact electronics item with essential features.", stock: 9 },
        { _id: 8, name: "Electronics Item 4", price: 89.99, originalPrice: 109.99, rating: 4, images: ["/E4.jpg"], category: "Electronics", description: "Advanced electronics product with superior quality.", stock: 7 },
        { _id: 9, name: "Home Item 1", price: 34.99, originalPrice: 44.99, rating: 4, images: ["/p1.jpg"], category: "Home", description: "Beautiful home decor item to enhance your living space.", stock: 14 },
        { _id: 10, name: "Home Item 2", price: 24.99, originalPrice: 29.99, rating: 3, images: ["/p2.jpg"], category: "Home", description: "Functional home accessory for everyday use.", stock: 20 },
        { _id: 11, name: "Sports Item 1", price: 69.99, originalPrice: 89.99, rating: 5, images: ["/p3.jpg"], category: "Sports", description: "High-quality sports equipment for fitness enthusiasts.", stock: 6 },
        { _id: 12, name: "Sports Item 2", price: 44.99, originalPrice: 54.99, rating: 4, images: ["/p4.jpg"], category: "Sports", description: "Durable sports gear for active lifestyles.", stock: 11 },
        { _id: 13, name: "Books Item 1", price: 14.99, originalPrice: 19.99, rating: 4, images: ["/p5.jpg"], category: "Books", description: "Engaging book for knowledge and entertainment.", stock: 25 },
        { _id: 14, name: "Books Item 2", price: 12.99, originalPrice: 16.99, rating: 3, images: ["/p6.jpg"], category: "Books", description: "Informative book covering various topics.", stock: 30 },
        { _id: 15, name: "Beauty Item 1", price: 27.99, originalPrice: 34.99, rating: 4, images: ["/s1.png"], category: "Beauty", description: "Premium beauty product for skincare routine.", stock: 16 },
        { _id: 16, name: "Beauty Item 2", price: 18.99, originalPrice: 23.99, rating: 4, images: ["/s2.png"], category: "Beauty", description: "Effective beauty treatment for glowing skin.", stock: 19 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch products on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let data;
        if (selectedCategory) {
          data = await api.getProductsByCategory(selectedCategory);
        } else {
          data = await api.getAllProducts();
        }
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback to hardcoded data if API fails
        setProducts([
          { _id: 1, name: "Fashion Item 1", price: 29.99, originalPrice: 39.99, rating: 4, images: ["/f1.jpg"], category: "Fashion", description: "Stylish and comfortable fashion item perfect for everyday wear.", stock: 15 },
          { _id: 2, name: "Fashion Item 2", price: 39.99, originalPrice: 49.99, rating: 5, images: ["/f2.jpg"], category: "Fashion", description: "Premium quality fashion piece with modern design.", stock: 8 },
          { _id: 3, name: "Fashion Item 3", price: 19.99, originalPrice: 24.99, rating: 3, images: ["/f3.jpg"], category: "Fashion", description: "Affordable and trendy fashion accessory.", stock: 22 },
          { _id: 4, name: "Fashion Item 4", price: 49.99, originalPrice: 59.99, rating: 4, images: ["/f4.webp"], category: "Fashion", description: "Elegant fashion item for special occasions.", stock: 5 },
          { _id: 5, name: "Electronics Item 1", price: 99.99, originalPrice: 129.99, rating: 5, images: ["/E1.jpg"], category: "Electronics", description: "High-performance electronics device with latest features.", stock: 12 },
          { _id: 6, name: "Electronics Item 2", price: 79.99, originalPrice: 99.99, rating: 4, images: ["/E2.jpg"], category: "Electronics", description: "Reliable electronics gadget for daily use.", stock: 18 },
          { _id: 7, name: "Electronics Item 3", price: 59.99, originalPrice: 74.99, rating: 3, images: ["/E3.jpg"], category: "Electronics", description: "Compact electronics item with essential features.", stock: 9 },
          { _id: 8, name: "Electronics Item 4", price: 89.99, originalPrice: 109.99, rating: 4, images: ["/E4.jpg"], category: "Electronics", description: "Advanced electronics product with superior quality.", stock: 7 },
          { _id: 9, name: "Home Item 1", price: 34.99, originalPrice: 44.99, rating: 4, images: ["/p1.jpg"], category: "Home", description: "Beautiful home decor item to enhance your living space.", stock: 14 },
          { _id: 10, name: "Home Item 2", price: 24.99, originalPrice: 29.99, rating: 3, images: ["/p2.jpg"], category: "Home", description: "Functional home accessory for everyday use.", stock: 20 },
          { _id: 11, name: "Sports Item 1", price: 69.99, originalPrice: 89.99, rating: 5, images: ["/p3.jpg"], category: "Sports", description: "High-quality sports equipment for fitness enthusiasts.", stock: 6 },
          { _id: 12, name: "Sports Item 2", price: 44.99, originalPrice: 54.99, rating: 4, images: ["/p4.jpg"], category: "Sports", description: "Durable sports gear for active lifestyles.", stock: 11 },
          { _id: 13, name: "Books Item 1", price: 14.99, originalPrice: 19.99, rating: 4, images: ["/p5.jpg"], category: "Books", description: "Engaging book for knowledge and entertainment.", stock: 25 },
          { _id: 14, name: "Books Item 2", price: 12.99, originalPrice: 16.99, rating: 3, images: ["/p6.jpg"], category: "Books", description: "Informative book covering various topics.", stock: 30 },
          { _id: 15, name: "Beauty Item 1", price: 27.99, originalPrice: 34.99, rating: 4, images: ["/s1.png"], category: "Beauty", description: "Premium beauty product for skincare routine.", stock: 16 },
          { _id: 16, name: "Beauty Item 2", price: 18.99, originalPrice: 23.99, rating: 4, images: ["/s2.png"], category: "Beauty", description: "Effective beauty treatment for glowing skin.", stock: 19 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  // Function to handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  // Main JSX return for the component
  return (
    // Main section with gray background
    <section className="bg-gray-100 py-4">
      {/* Breadcrumb navigation */}
      <div className="container">
        <Breadcrumbs aria-label="breadcrumb">
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="inherit"
            href="/"
            onClick={handleClick}
          >
            Home
          </Link>
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="inherit"
            href="/material-ui/getting-started/installation/"
            onClick={handleClick}
          >
            Product Listing
          </Link>
        </Breadcrumbs>
      </div>

      {/* Main content area with sidebar and product grid */}
      <div className="container flex gap-3">
        {/* Sidebar section */}
        <div className="sidebarWrapper w-[20%] h-full bg-white p-4">
          Shop by Category
          <Side />
        </div>
        {/* Product listing area */}
        <div className="productGrid w-[80%]">
          {/* Product count and sorting/filtering controls */}
          <div className="flex justify-between items-center p-4 bg-white mb-4 rounded-lg shadow-sm">
            <p className="text-gray-600">Showing {products.length} products</p>
            <div className="flex items-center gap-4">
              {/* Refresh button */}
              <button
                onClick={fetchProducts}
                className="p-2 border border-gray-300 rounded hover:bg-gray-100"
                title="Refresh products"
              >
                <Refresh className="w-5 h-5" />
              </button>
              {/* Sorting dropdown */}
              <select className="border border-gray-300 rounded px-3 py-1">
                <option>Sort by: Relevance</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
                <option>Newest</option>
              </select>
              {/* View toggle buttons (list/grid) */}
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 rounded hover:bg-gray-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </button>
                <button className="p-2 border border-gray-300 rounded hover:bg-gray-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* Product grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {/* Loading state */}
            {loading ? (
              <div className="col-span-full text-center py-8">
                <p className="text-gray-500">Loading products...</p>
              </div>
            ) : (
              /* Map through products to render each product card */
              products.map((product) => (
                <div key={product._id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  {/* Product image - now clickable */}
                  <img
                    src={product.images && product.images[0] ?
                      (product.images[0].startsWith('backend/uploads/') ?
                        product.images[0].replace('backend/uploads/', '/uploads/') :
                        product.images[0]) :
                      "/placeholder.jpg"}
                    alt={product.name}
                    className="w-full h-48 object-cover mb-4 rounded cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => navigate(`/product/${product._id}`)}
                  />
                  {/* Product name - now clickable */}
                  <h3
                    className="text-lg font-semibold mb-2 cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    {product.name}
                  </h3>
                  {/* Product price */}
                  <p className="text-gray-600 text-xl font-bold mb-2">${product.price}</p>
                  {/* Product rating stars */}
                  <div className="flex items-center mb-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className={`text-lg ${i < (product.rating || 0) ? "text-yellow-400" : "text-gray-300"}`}>
                        ★
                      </span>
                    ))}
                    <span className="ml-2 text-sm text-gray-500">({product.rating || 0})</span>
                  </div>
                  {/* Add to cart button */}
                  <button
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors"
                    onClick={() => {
                      addToCart(product);
                      navigate('/cart');
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>


    </section>
  );
};

export default Productlisting;