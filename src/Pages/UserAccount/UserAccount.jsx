
import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaEdit, FaShoppingCart, FaHistory, FaHeart, FaBell, FaKey, FaCamera, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const UserAccount = () => {
  const { cartItems } = useContext(CartContext);
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [userDetails, setUserDetails] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address ? `${user.address.street}, ${user.address.city}, ${user.address.state}, ${user.address.zipCode}, ${user.address.country}` : '',
    profilePicture: user?.avatar || null,
  });

  // Update userDetails when user data changes
  useEffect(() => {
    if (user) {
      setUserDetails({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address ? `${user.address.street}, ${user.address.city}, ${user.address.state}, ${user.address.zipCode}, ${user.address.country}` : '',
        profilePicture: user.avatar || null,
      });
    }
  }, [user]);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  // Mock wishlist data
  const [wishlist] = useState([
    { id: 1, name: 'Wireless Headphones', price: 99.99, image: '/src/assets/p1.jpg' },
    { id: 2, name: 'Smart Watch', price: 199.99, image: '/src/assets/p2.jpg' },
  ]);

  // Mock notifications data
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your order has been shipped!', date: '2023-10-15', read: false },
    { id: 2, message: 'New products available in Electronics category', date: '2023-10-14', read: true },
  ]);

  // Load previous orders from localStorage or use default data
  const [previousOrders, setPreviousOrders] = useState(() => {
    const savedOrders = localStorage.getItem('userOrders');
    return savedOrders ? JSON.parse(savedOrders) : [
      {
        id: 1,
        date: '2023-10-01',
        items: [
          { name: 'Product A', quantity: 2, price: 20 },
          { name: 'Product B', quantity: 1, price: 15 },
        ],
        total: 55,
        status: 'Delivered',
      },
      {
        id: 2,
        date: '2023-09-15',
        items: [
          { name: 'Product C', quantity: 1, price: 30 },
        ],
        total: 30,
        status: 'Shipped',
      },
    ];
  });

  // Function to save orders to localStorage
  const saveOrdersToLocalStorage = (orders) => {
    localStorage.setItem('userOrders', JSON.stringify(orders));
  };

  // Function to add a new order (for demonstration)
  const addNewOrder = (newOrder) => {
    const updatedOrders = [...previousOrders, newOrder];
    setPreviousOrders(updatedOrders);
    saveOrdersToLocalStorage(updatedOrders);
  };

  const handleUserDetailsChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleSaveDetails = () => {
    // In a real app, this would save to backend
    toast.success('User details saved successfully!');
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserDetails({ ...userDetails, profilePicture: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match!');
      return;
    }
    // In a real app, this would update the password
    toast.success('Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center p-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading your account details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center p-12">
            <div className="text-center">
              <FaUser className="text-6xl text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">Please log in to view your account details.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Sidebar */}
            <div className="lg:w-1/4 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6">
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    {userDetails.profilePicture ? (
                      <img src={userDetails.profilePicture} alt="Profile" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <FaUser className="text-3xl text-gray-600" />
                    )}
                  </div>
                  <label htmlFor="profile-picture" className="absolute bottom-0 right-0 bg-indigo-500 rounded-full p-2 cursor-pointer hover:bg-indigo-600 transition-colors">
                    <FaCamera className="text-white text-sm" />
                  </label>
                  <input
                    type="file"
                    id="profile-picture"
                    className="hidden"
                    accept="image/*"
                    onChange={handleProfilePictureChange}
                  />
                </div>
                <h2 className="text-xl font-bold">{userDetails.name}</h2>
                <p className="text-indigo-200">{userDetails.email}</p>
              </div>

              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'profile' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaUser />
                  <span>Profile</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'orders' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaHistory />
                  <span>Order History</span>
                </button>
                <button
                  onClick={() => setActiveTab('cart')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'cart' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaShoppingCart />
                  <span>Current Cart</span>
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'wishlist' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaHeart />
                  <span>Wishlist</span>
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'notifications' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaBell />
                  <span>Notifications</span>
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 ml-auto">
                      {notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                    activeTab === 'security' ? 'bg-white bg-opacity-20 shadow-lg' : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <FaKey />
                  <span>Security</span>
                </button>
              </nav>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4 p-8">
              {activeTab === 'profile' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Information</h1>
                  <form onSubmit={(e) => { e.preventDefault(); handleSaveDetails(); }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                          value={userDetails.name}
                          onChange={handleUserDetailsChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                          value={userDetails.email}
                          onChange={handleUserDetailsChange}
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
                    >
                      <FaEdit className="inline mr-2" />
                      Save Details
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">Order History</h1>
                  {previousOrders.length === 0 ? (
                    <div className="text-center py-12">
                      <FaHistory className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No previous orders</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {previousOrders.map((order) => (
                        <div key={order.id} className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-xl font-semibold text-gray-900">Order #{order.id}</span>
                            <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full">{order.date}</span>
                          </div>
                          <div className="space-y-2 mb-4">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex justify-between items-center bg-white p-3 rounded-lg">
                                <span className="font-medium">{item.name} x {item.quantity}</span>
                                <span className="text-indigo-600 font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                            <span className="text-lg font-bold text-gray-900">Total: ${order.total.toFixed(2)}</span>
                            <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'cart' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">Current Cart</h1>
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">Your cart is empty</p>
                    </div>
                  ) : (
                    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                      <div className="space-y-4 mb-6">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                            <span className="font-medium text-gray-900">{item.name} x {item.quantity}</span>
                            <span className="text-indigo-600 font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                        <span className="text-xl font-bold text-gray-900">Total</span>
                        <span className="text-2xl font-bold text-indigo-600">${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">My Wishlist</h1>
                  {wishlist.length === 0 ? (
                    <div className="text-center py-12">
                      <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">Your wishlist is empty</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlist.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                          <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-indigo-600 font-bold text-lg">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">Notifications</h1>
                  {notifications.length === 0 ? (
                    <div className="text-center py-12">
                      <FaBell className="text-6xl text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No notifications</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 rounded-lg shadow-sm border cursor-pointer transition-all duration-200 ${
                            notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                          }`}
                          onClick={() => markNotificationAsRead(notification.id)}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <p className={`text-sm ${notification.read ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">{notification.date}</p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full ml-4 mt-2"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-8">Security Settings</h1>
                  <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Change Password</h2>
                    <form onSubmit={(e) => { e.preventDefault(); handleChangePassword(); }} className="space-y-6">
                      <div>
                        <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="currentPassword"
                            name="currentPassword"
                            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                            value={passwordData.currentPassword}
                            onChange={handlePasswordChange}
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <FaEyeSlash className="text-gray-400" /> : <FaEye className="text-gray-400" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                        <input
                          type="password"
                          id="newPassword"
                          name="newPassword"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                        <input
                          type="password"
                          id="confirmPassword"
                          name="confirmPassword"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-3 px-6 rounded-lg hover:from-red-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 transform hover:scale-105"
                      >
                        <FaKey className="inline mr-2" />
                        Change Password
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAccount;
