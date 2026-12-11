import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

const VALID_CITIES = ['Kannur', 'Iritty', 'Aralam', 'Mattannur', 'Other'];

const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: '30d'
  });
};

const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone) => {
  return /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{4,6}$/.test(phone);
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, city } = req.body;

    // Validation
    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Name must be at least 2 characters' });
    }

    if (!email || !validateEmail(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    if (!phone || !validatePhone(phone)) {
      return res.status(400).json({ message: 'Invalid phone number format' });
    }

    if (!city || !VALID_CITIES.includes(city)) {
      return res.status(400).json({ message: 'Invalid city selection' });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const documentUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      phone: phone.trim(),
      city,
      aadhaarDocUrl: documentUrl,
      status: 'pending' // Admin must approve
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      city: user.city,
      message: 'Registration successful! Your account status is pending admin approval.'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        role: user.role,
        status: user.status,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      if (req.body.name && req.body.name.trim().length >= 2) {
        user.name = req.body.name.trim();
      }
      if (req.body.phone && validatePhone(req.body.phone)) {
        user.phone = req.body.phone.trim();
      }
      if (req.body.city && VALID_CITIES.includes(req.body.city)) {
        user.city = req.body.city;
      }
      if (req.body.password && req.body.password.length >= 6) {
        user.password = req.body.password;
      }
      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        city: updatedUser.city,
        role: updatedUser.role,
        status: updatedUser.status,
        token: generateToken(updatedUser._id)
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !validateEmail(email)) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      // Don't reveal if user exists or not for security
      return res.json({ message: 'If an account with that email exists, password reset instructions have been sent.' });
    }

    // In a real implementation, you would:
    // 1. Generate a password reset token
    // 2. Save it to the user document with expiry
    // 3. Send email with reset link
    // For now, we'll just return success

    res.json({ message: 'If an account with that email exists, password reset instructions have been sent.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
