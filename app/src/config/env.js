const dotenv = require('dotenv');

dotenv.config();

const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: (process.env.NODE_ENV || 'development') === 'production',
  isTest: (process.env.NODE_ENV || 'development') === 'test',
  port: toInt(process.env.PORT, 3000),
  appName: process.env.APP_NAME || 'docker-jenkins-github-actions-cicd',
  appVersion: process.env.APP_VERSION || '1.0.0',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  rateLimitWindowMs: toInt(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
  rateLimitMax: toInt(process.env.RATE_LIMIT_MAX, 100),
  logLevel: process.env.LOG_LEVEL || 'info',
  logDir: process.env.LOG_DIR || 'logs',
  logToFile: process.env.LOG_TO_FILE === 'true',
  shutdownTimeoutMs: toInt(process.env.SHUTDOWN_TIMEOUT_MS, 10000),
  metricsEnabled: process.env.METRICS_ENABLED !== 'false',
};

module.exports = env;
