# API Documentation

This document provides comprehensive information about the API endpoints available in this MERN e-commerce application.

## Base URL
```
http://localhost:8000/api
```

## API Root Endpoint

#### Get API Status
- **Endpoint:** `GET /api`
- **Description:** Get API status and version information
- **Response:**
  ```json
  {
    "message": "API is running",
    "version": "1.0.0"
  }
  ```

#### Create User
- **Endpoint:** `POST /api`
- **Description:** Create a new user account
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "message": "User created successfully",
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```

## Authentication
Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## User Endpoints

### Authentication

#### Register User
- **Endpoint:** `POST /api/user/register`
- **Description:** Register a new user account
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
  ```

#### Login User
- **Endpoint:** `POST /api/user/login`
- **Description:** Authenticate user and get JWT token
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
  ```

#### Send OTP
- **Endpoint:** `POST /api/user/send-otp`
- **Description:** Send OTP for email verification
- **Body:**
  ```json
  {
    "email": "john@example.com"
  }
  ```

#### Verify OTP
- **Endpoint:** `POST /api/user/verify-otp`
- **Description:** Verify OTP code
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "otp": "123456"
  }
  ```

#### Email Verification Check
- **Endpoint:** `POST /api/user/email-verify`
- **Description:** Check if email is verified
- **Body:**
  ```json
  {
    "email": "john@example.com"
  }
  ```

### Profile Management

#### Get User Profile
- **Endpoint:** `GET /api/user/profile`
- **Description:** Get current user's profile information
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "success": true,
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "status": "active",
      "avatar": "",
      "phone": "",
      "address": {
        "street": "",
        "city": "",
        "state": "",
        "zipCode": "",
        "country": ""
      }
    }
  }
  ```

#### Update User Profile
- **Endpoint:** `PUT /api/user/profile`
- **Description:** Update user profile information
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "name": "John Doe Updated",
    "phone": "+1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    }
  }
  ```

#### Change Password
- **Endpoint:** `PUT /api/user/change-password`
- **Description:** Change user password
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "currentPassword": "oldpassword",
    "newPassword": "newpassword123"
  }
  ```

#### Delete User Account
- **Endpoint:** `DELETE /api/user/delete`
- **Description:** Delete user account
- **Headers:** `Authorization: Bearer <token>`

## Admin Endpoints

### Authentication
Admin authentication follows the same pattern as user authentication but uses admin-specific endpoints.

### Data Management

#### Get All Users
- **Endpoint:** `GET /api/admin/users`
- **Description:** Get all users (admin only)
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  [
    {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "status": "active",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
  ```

#### Get All Products
- **Endpoint:** `GET /api/admin/products`
- **Description:** Get all products (admin only)
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  [
    {
      "id": "...",
      "name": "Wireless Headphones",
      "description": "High-quality wireless headphones",
      "price": 199.99,
      "category": "Electronics",
      "brand": "AudioTech",
      "stock": 50,
      "status": "active"
    }
  ]
  ```

#### Get All Orders
- **Endpoint:** `GET /api/admin/orders`
- **Description:** Get all orders (admin only)
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  [
    {
      "id": "...",
      "user": {
        "name": "John Doe",
        "email": "john@example.com"
      },
      "customer": {
        "name": "John Doe",
        "email": "john@example.com"
      },
      "items": [
        {
          "product": "...",
          "name": "Wireless Headphones",
          "price": 199.99,
          "quantity": 1
        }
      ],
      "total": 199.99,
      "status": "delivered",
      "paymentMethod": "card",
      "paymentStatus": "paid",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ]
  ```

#### Seed Sample Data
- **Endpoint:** `POST /api/admin/seed`
- **Description:** Create sample data for testing (admin only)
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  {
    "message": "Sample data created successfully",
    "counts": {
      "users": 3,
      "products": 3,
      "orders": 2
    }
  }
  ```

## Frontend API Usage

The frontend uses a centralized API utility located in `src/utils/api.js`. Here are some examples:

### Admin Login
```javascript
import { api } from '../utils/api.js';

const loginAdmin = async (credentials) => {
  try {
    const result = await api.adminLogin(credentials);
    if (result.success) {
      localStorage.setItem('adminToken', result.token);
    }
    return result;
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### Fetch Users
```javascript
const fetchUsers = async () => {
  try {
    const users = await api.getUsers();
    return users;
  } catch (error) {
    console.error('Failed to fetch users:', error);
  }
};
```

### Add Product
```javascript
const addNewProduct = async (productData) => {
  try {
    const result = await api.addProduct(productData);
    return result;
  } catch (error) {
    console.error('Failed to add product:', error);
  }
};
```

## Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Environment Variables

Create a `.env` file in the backend directory:
```
PORT=8000
MONGODB_URI=mongodb://localhost:27017/your_database
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

## Running the API

1. Navigate to the backend directory
2. Install dependencies: `npm install`
3. Start the server: `npm run dev` (for development with nodemon) or `npm start` (for production)
4. The API will be available at `http://localhost:8000`

## Testing the API

You can test the API using tools like Postman or curl:

```bash
# Test the root endpoint
curl http://localhost:8000/

# Register a new user
curl -X POST http://localhost:8000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
