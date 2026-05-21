export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      status: 'failed',
      message: 'File size exceeds the 5MB limit',
    });
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    return res.status(400).json({
      status: 'error',
      message: 'Unexpected field name. Use "document" as the field name',
    });
  }

  // Joi validation error
  if (err.isJoi) {
    return res.status(400).json({
      status: 'failed',
      message: 'Validation error',
      errors: err.details.map((d) => d.message),
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ status: 'failed', message: 'Invalid token' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ status: 'failed', message: 'Token expired' });
  }

  // PostgreSQL unique violation
  if (err.code === '23505') {
    return res.status(409).json({ status: 'failed', message: 'Data already exists' });
  }

  // Operational errors (AppError yang kita throw sendiri)
  if (err.isOperational) {
    return res.status(err.statusCode).json({ status: 'failed', message: err.message });
  }

  // Unknown errors
  return res.status(500).json({ status: 'failed', message: 'Internal server error' });
};

export default errorMiddleware;