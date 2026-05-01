import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'
import Home from './Pages/Home/Home.jsx'
import ProductDetails from './Pages/ProductDetails.jsx'
import Productlisting from './Frontend/components/Productlisting.jsx'
import Cart from './Pages/Cart/Cart.jsx'
import Login from './Pages/Login/Login.jsx'
import Register from './Pages/Register/Register.jsx'
import Signup from './Pages/Signup/Signup.jsx'
import About from './Pages/About/About.jsx'
import Checkout from './Pages/Checkout/Checkout.jsx'
import UserAccount from './Pages/UserAccount/UserAccount.jsx'
import AdminLogin from './Pages/Admin/AdminLogin.jsx'
import AdminSignup from './Pages/Admin/AdminSignup.jsx'
import AdminPanel from './Pages/Admin/AdminPanel.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from '@/context/CartContext' // Import CartProvider for global cart state management
import { WishlistProvider } from './context/WishlistContext.jsx' // Import WishlistProvider for global wishlist state management

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />}>
                <Route index element={<Home />} />
                <Route path="/productlisting" element={<Productlisting />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/account" element={<UserAccount />} />
              </Route>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/signup" element={<AdminSignup />} />
              <Route path="/admin/panel" element={<AdminPanel />} />
            </Routes>
            <Toaster />
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>
)
