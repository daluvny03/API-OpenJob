import jwt from 'jsonwebtoken';
import { AppError } from './errorMiddleware.js';

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Missing or invalid Authorization header', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);

    if (!decoded.id) {
      throw new AppError('Invalid token payload', 401);
    }

    req.user = decoded;

    next();
  } catch (err) {
    next(err);
  }
};

export default authMiddleware;