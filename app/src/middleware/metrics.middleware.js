const {
  httpRequestsTotal,
  httpRequestDurationSeconds,
  httpRequestsInFlight,
} = require('../config/metrics');

const metricsMiddleware = (req, res, next) => {
  if (req.path === '/metrics') {
    return next();
  }

  const endTimer = httpRequestDurationSeconds.startTimer();
  httpRequestsInFlight.inc();

  res.on('finish', () => {
    const routePath = req.route ? `${req.baseUrl}${req.route.path}` : req.path || 'unknown';
    const labels = {
      method: req.method,
      route: routePath,
      status_code: String(res.statusCode),
    };

    httpRequestsTotal.inc(labels);
    endTimer(labels);
    httpRequestsInFlight.dec();
  });

  return next();
};

module.exports = metricsMiddleware;
