const client = require('prom-client');
const env = require('./env');

const register = new client.Registry();

register.setDefaultLabels({
  app: env.appName,
  version: env.appVersion,
  environment: env.nodeEnv,
});

client.collectDefaultMetrics({
  register,
  prefix: 'node_app_',
});

const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests processed',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
});

const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request latency in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
  registers: [register],
});

const httpRequestsInFlight = new client.Gauge({
  name: 'http_requests_in_flight',
  help: 'Number of HTTP requests currently being processed',
  registers: [register],
});

const usersTotalGauge = new client.Gauge({
  name: 'app_users_total',
  help: 'Current total number of users in the store',
  registers: [register],
});

module.exports = {
  register,
  httpRequestsTotal,
  httpRequestDurationSeconds,
  httpRequestsInFlight,
  usersTotalGauge,
};
