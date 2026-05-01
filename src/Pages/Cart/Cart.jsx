import React, { useContext } from 'react';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext.jsx'; // Import CartContext for cart functionality

const Cart = () => {
  // Use cart context to access cart state and functions
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('Cart must be used within a CartProvider');
  }
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = context;

  // Debug: Log cart items to console
  console.log('Cart items:', cartItems);
  console.log('Cart items length:', cartItems.length);

  // Calculate total using context function
  const total = getCartTotal();

  // Currency conversion: 1 USD = 83 INR (approximate)
  const usdToInr = 83;
  const formatPrice = (price) => {
    return (price * usdToInr).toFixed(2);
  };

return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-8">Shopping Cart</h1>

{cartItems.length === 0 ? (
          <div className="text-center py-16 glass-card p-8">
            <p className="text-gray-500 text-lg">Your cart is empty</p>
            <a href="/" className="mt-4 inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg">
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
<div className="lg:col-span-2">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4">Cart Items</h2>
                {cartItems.map((item) => (
                  <CartItem
                    key={item._id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                    formatPrice={formatPrice}
                  />
                ))}
              </div>
            </div>

{/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>₹{formatPrice(10)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>₹{formatPrice(total * 0.08)}</span>
                  </div>
                </div>
                <hr className="my-4" />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>₹{formatPrice(total + 10 + total * 0.08)}</span>
                </div>
                <Link to="/checkout" className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg inline-block text-center">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// CartItem Component
const CartItem = ({ item, onUpdateQuantity, onRemove, formatPrice }) => {
  return (
    <div className="flex items-center border-b border-gray-200 py-4 last:border-b-0">
      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded mr-4" />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-gray-600">₹{formatPrice(item.price)}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
          className="p-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          <FaMinus size={12} />
        </button>
        <span className="w-8 text-center">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
          className="p-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          <FaPlus size={12} />
        </button>
      </div>
      <div className="ml-4 text-right">
        <p className="font-semibold">₹{formatPrice(item.price * item.quantity)}</p>
        <button
          onClick={() => onRemove(item._id)}
          className="text-red-500 hover:text-red-700 mt-1"
        >
          <FaTrash size={14} />
        </button>
      </div>
    </div>
  );
};

export default Cart;
