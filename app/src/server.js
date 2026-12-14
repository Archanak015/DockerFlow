const http = require('http');
const app = require('./app');
const env = require('./config/env');
const logger = require('./config/logger');
const { setShuttingDown } = require('./controllers/health.controller');

const server = http.createServer(app);

server.listen(env.port, () => {
  logger.info('Server started successfully', {
    port: env.port,
    environment: env.nodeEnv,
    version: env.appVersion,
    pid: process.pid,
  });
});

let isShuttingDown = false;

const shutdown = (signal) => {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;
  setShuttingDown(true);

  logger.info('Received shutdown signal, draining connections', { signal });

  const forceExitTimer = setTimeout(() => {
    logger.error('Graceful shutdown timed out, forcing exit');
    process.exit(1);
  }, env.shutdownTimeoutMs);

  forceExitTimer.unref();

  server.close((err) => {
    clearTimeout(forceExitTimer);
    if (err) {
      logger.error('Error while closing HTTP server', { error: err.message });
      process.exit(1);
    }
    logger.info('HTTP server closed cleanly');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Promise Rejection', {
    reason: reason instanceof Error ? reason.message : String(reason),
  });
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception', { error: error.message, stack: error.stack });
  shutdown('uncaughtException');
});

module.exports = server;
