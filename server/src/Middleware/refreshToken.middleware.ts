import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import UserModel from '../Models/user.model';

export const refreshAccessTokenMiddleware = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const { refreshToken } = req.body;

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    const user = await UserModel.findOne({ refreshToken });

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    // Attach the user to the request object for further processing
    req.user = user;

    next();
  } catch (error) {
    console.error('Error in refreshAccessTokenMiddleware:', error.message);
    res.status(401).json({ error: 'Invalid refresh token' });
  }
};
