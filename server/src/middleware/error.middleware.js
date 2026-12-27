import AppError from '../errors/AppError.js';
import { Prisma } from '../../generated/prisma/client.ts';
import { ZodError } from 'zod';

const prismaErrorMap = {
  P2002: {
    statusCode: 409,
    message: 'This value already exists',
  },
  P2025: {
    statusCode: 404,
    message: 'Resource not found',
  },
};

export function errorMiddleware(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const errorData = prismaErrorMap[err.code];

    if (errorData) {
      return res
        .status(errorData.statusCode)
        .json({ message: errorData.message });
    }
  }

  if (err instanceof ZodError) {
    return res.status(400).json({ message: err.issues });
  }

  console.error(err);

  return res.status(500).json({ issues: 'Internal server error' });
}
