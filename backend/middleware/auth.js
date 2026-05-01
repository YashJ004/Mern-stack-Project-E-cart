// Authentication middleware for JWT token verification and role-based access control

import jwt from 'jsonwebtoken';

/**
 * Middleware to authenticate JWT token
 * Verifies the access token from Authorization header or cookies
 * Attaches user information to req.user if token is valid
 * Used to protect routes that require user authentication
 */
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  const cookieToken = req.cookies.accessToken; // Check for token in cookies

  const finalToken = token || cookieToken;

  if (!finalToken) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(finalToken, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

/**
 * Middleware to check if user has admin role
 * Must be used after authenticateToken middleware
 * Restricts access to admin-only routes
 * Used to protect routes that require administrative privileges
 */
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};
