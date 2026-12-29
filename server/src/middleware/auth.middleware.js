import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError.js';

export function authMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    throw new AppError('Unauthorized', 401);
  }

  let payload;

  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (_) {
    throw new AppError('Unauthorized', 401);
  }

  req.user = { id: payload.userId };
  next();
}
