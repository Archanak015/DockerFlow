const logger = require('../config/logger');
const env = require('../config/env');

const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const isServerError = statusCode >= 500;

  logger.error(err.message, {
    statusCode,
    method: req.method,
    path: req.originalUrl,
    requestId: req.id,
    stack: isServerError ? err.stack : undefined,
    details: err.details || undefined,
  });

  const payload = {
    success: false,
    message: isServerError && env.isProduction ? 'Internal server error' : err.message,
    ...(err.details ? { errors: err.details } : {}),
    ...(req.id ? { requestId: req.id } : {}),
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;
