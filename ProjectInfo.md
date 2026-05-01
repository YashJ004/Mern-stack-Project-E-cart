# 🛒 MERN E-Commerce Application

A full-stack online shopping platform built with MongoDB, Express.js, React, and Node.js.

## 🚀 How to Run

```bash
# Frontend Setup
npm install
npm run dev

# Backend Setup
cd backend
npm install
npm run dev
```

## ✨ Features

### User Features
- User registration & login
- OTP email verification
- Profile management (update info, change password)
- Product browsing & search
- Category filtering
- Shopping cart
- Wishlist
- Order placement & history
- Checkout process
- Product reviews & ratings

### Admin Features
- Admin login (separate from user)
- Dashboard with statistics
- User management (view, update, delete)
- Product management (CRUD)
- Order management (status updates)
- Category management
- Sample data seeding

## 📦 Dependencies

### Frontend
- react, react-dom (^19.2.0)
- react-router-dom (^7.10.1)
- @mui/material, @mui/icons-material (^7.3.6)
- @emotion/react, @emotion/styled (^11.14.0)
- styled-components (^6.1.19)
- react-hot-toast (^2.6.0)
- react-icons (^5.5.0)
- recharts (^3.6.0)
- swiper (^12.0.3)
- tailwindcss (^3.4.19)
- vite (^7.2.4)

### Backend
- express (^5.2.1)
- mongoose (^9.1.2)
- jsonwebtoken (^9.0.3)
- bcryptjs (^3.0.3)
- multer (^2.0.2)
- cloudinary (^2.8.0)
- nodemailer (^7.0.12)
- otp-generator (^4.0.1)
- cors (^2.8.5)
- helmet (^8.1.0)
- dotenv (^17.2.3)
- nodemon (^3.1.11)

## 🔌 API Endpoints

### Authentication
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `POST /api/user/send-otp` - Send OTP verification
- `POST /api/user/verify-otp` - Verify OTP
- `POST /api/admin/login` - Admin login

### User Profile
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/change-password` - Change password
- `DELETE /api/user/delete` - Delete account

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get by category
- `GET /api/products/search` - Search products
- `POST /api/admin/products` - Add product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)

### Orders
- `POST /api/user/orders` - Place order
- `GET /api/user/orders` - Get user orders
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id` - Update order status (admin)

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/products` - Get all products
- `POST /api/admin/seed` - Seed sample data

## 🔐 Default Admin Account
- Email: `qwer@test.com`
- Password: `qwer@123`

## 🛠️ Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🏗️ Architecture

### Frontend (React + Vite)
- Pages: Home, ProductDetails, Cart, Checkout, Login, Register, AdminPanel
- Components: Header, Footer, ProductSlider, CategorySlider, Sidebar
- Context: AuthContext, CartContext, WishlistContext
- Styling: Tailwind CSS + Styled Components

### Backend (Node.js + Express)
- MVC Pattern: Models, Controllers, Routes
- MongoDB with Mongoose ODM
- JWT authentication with role-based access control
- File uploads with Multer + Cloudinary
