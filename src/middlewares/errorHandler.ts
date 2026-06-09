import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const isDev = process.env.NODE_ENV !== 'production';

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }

  if (err.name === 'SequelizeEmptyResultError') {
    return res.status(404).json({ status: 'error', message: 'Not found' });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ status: 'error', message: 'Already exists' });
  }

  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({ status: 'error', message: err.message });
  }

  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
    ...(isDev && { stack: err.stack }),
  });
};
