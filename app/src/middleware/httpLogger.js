const crypto = require('crypto');
const morgan = require('morgan');
const logger = require('../config/logger');

const requestIdMiddleware = (req, res, next) => {
  const incomingId = req.headers['x-request-id'];
  req.id = typeof incomingId === 'string' && incomingId.trim() ? incomingId.trim() : crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
};

morgan.token('id', (req) => req.id || '-');

const httpLogger = morgan(
  ':id :remote-addr :method :url :status :res[content-length] - :response-time ms',
  {
    stream: logger.stream,
    skip: (req) => req.path === '/health' || req.path === '/metrics',
  },
);

module.exports = {
  requestIdMiddleware,
  httpLogger,
};
