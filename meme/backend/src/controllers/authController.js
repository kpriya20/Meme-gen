import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import logger from '../utils/logger.js';

const JWT_SECRET = process.env.JWT_SECRET || 'memeverse_super_secret_jwt_key_98765';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'memeverse_super_secret_refresh_key_98765';

// In-Memory simulated Database
const users = [];

// Seed Demo User
(async () => {
  try {
    const hashedPassword = await bcrypt.hash('Password123!', 10);
    users.push({
      id: 'demo-user-123',
      name: 'Demo User',
      username: 'demomemer',
      email: 'demo@memeverse.com',
      password: hashedPassword
    });
    logger.info('Demo user seeded successfully (demo@memeverse.com / Password123!)');
  } catch (err) {
    logger.error('Failed to seed demo user:', err.message);
  }
})();

// Helper to generate access and refresh tokens
function generateTokens(user) {
  const payload = { id: user.id, username: user.username, email: user.email };
  
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' });
  
  return { accessToken, refreshToken };
}

// Cookie Options
const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
});

/**
 * Register Controller
 */
export async function register(req, res, next) {
  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ success: false, message: 'All registration fields are required.' });
    }

    // Check if email or username already exists
    const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    const usernameExists = users.some(u => u.username.toLowerCase() === username.toLowerCase());

    if (emailExists) {
      return res.status(400).json({ success: false, message: 'An account with this email address already exists.' });
    }

    if (usernameExists) {
      return res.status(400).json({ success: false, message: 'This username is already taken.' });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save User
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      username,
      email,
      password: hashedPassword
    };
    users.push(newUser);

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(newUser);

    // Set Refresh Token in HttpOnly cookie
    res.cookie('refreshToken', refreshToken, getCookieOptions());

    logger.info(`User registered successfully: ${username}`);
    
    return res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      accessToken,
      user: {
        id: newUser.id,
        name: newUser.name,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Login Controller
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    // Find User
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email address or password.' });
    }

    // Verify Password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email address or password.' });
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user);

    // Set Refresh Token Cookie
    res.cookie('refreshToken', refreshToken, getCookieOptions());

    logger.info(`User logged in: ${user.username}`);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully!',
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Refresh Token Controller
 */
export async function refresh(req, res, next) {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'Authentication required. No refresh token found.' });
    }

    // Verify Refresh Token
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    } catch (err) {
      return res.status(401).json({ success: false, message: 'Invalid or expired refresh token.' });
    }

    // Find User in Memory db
    const user = users.find(u => u.id === decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'User account not found.' });
    }

    // Generate new tokens
    const tokens = generateTokens(user);

    // Update Refresh Token Cookie
    res.cookie('refreshToken', tokens.refreshToken, getCookieOptions());

    return res.status(200).json({
      success: true,
      accessToken: tokens.accessToken,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Forgot Password Controller
 */
export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email address is required.' });
    }

    // Check if user exists
    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

    // We simulate sending a reset link (always return success for privacy/security reasons, but log it)
    if (userExists) {
      logger.info(`Forgot Password: Reset email link generated and simulated for: ${email}`);
    } else {
      logger.warn(`Forgot Password requested for non-existent email: ${email}`);
    }

    return res.status(200).json({
      success: true,
      message: 'If that email address exists, we have sent a password reset link to it.'
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Logout Controller
 */
export async function logout(req, res, next) {
  try {
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });
    
    logger.info('User logged out successfully.');
    
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully!'
    });
  } catch (error) {
    next(error);
  }
}
