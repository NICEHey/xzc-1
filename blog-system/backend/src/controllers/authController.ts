import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

interface AuthRequest extends Request {
  user?: any;
}

export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        code: 400,
        message: 'Please provide username, email and password',
        data: null
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        code: 400,
        message: 'User already exists',
        data: null
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      code: 201,
      message: 'User registered successfully',
      data: {
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        code: 400,
        message: 'Please provide email and password',
        data: null
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        code: 400,
        message: 'Invalid credentials',
        data: null
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        code: 400,
        message: 'Invalid credentials',
        data: null
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.status(200).json({
      code: 200,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};

export const getCurrentUser = async (req: AuthRequest, res: Response) => {
  try {
    res.status(200).json({
      code: 200,
      message: 'success',
      data: {
        user: req.user
      }
    });
  } catch (error: any) {
    res.status(500).json({
      code: 500,
      message: error.message,
      data: null
    });
  }
};