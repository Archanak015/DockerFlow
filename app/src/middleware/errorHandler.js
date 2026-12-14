const logger = require('../config/logger');
const env = require('../config/env');

const errorHandler = (err, req, res, _next) => {
  const isInvalidJson = err instanceof SyntaxError && err.status === 400 && 'body' in err;
  const statusCode = isInvalidJson ? 400 : err.statusCode || 500;
  const message = isInvalidJson ? 'Invalid JSON payload' : err.message;
  const isServerError = statusCode >= 500;

  logger.error(message, {
    statusCode,
    method: req.method,
    path: req.originalUrl,
    requestId: req.id,
    stack: isServerError ? err.stack : undefined,
    details: err.details || undefined,
  });

  const payload = {
    success: false,
    message: isServerError && env.isProduction ? 'Internal server error' : message,
    ...(err.details ? { errors: err.details } : {}),
    ...(req.id ? { requestId: req.id } : {}),
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;
