const os = require('os');
const env = require('../config/env');
const asyncHandler = require('../middleware/asyncHandler');

let shuttingDown = false;

const setShuttingDown = (value) => {
  shuttingDown = Boolean(value);
};

const getRoot = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    service: env.appName,
    version: env.appVersion,
    environment: env.nodeEnv,
    message: 'Docker + Jenkins + GitHub Actions CI/CD API is running',
    endpoints: {
      health: '/health',
      users: '/users',
      metrics: '/metrics',
      docs: '/api-docs',
    },
    timestamp: new Date().toISOString(),
  });
});

const getHealth = asyncHandler(async (req, res) => {
  const statusCode = shuttingDown ? 503 : 200;
  const status = shuttingDown ? 'draining' : 'ok';
  const cpu = process.cpuUsage();
  const memory = process.memoryUsage();

  res.status(statusCode).json({
    status,
    service: env.appName,
    version: env.appVersion,
    environment: env.nodeEnv,
    pid: process.pid,
    nodeVersion: process.version,
    uptimeSeconds: Number(process.uptime().toFixed(2)),
    hostname: os.hostname(),
    memory: {
      rssMB: Number((memory.rss / 1024 / 1024).toFixed(2)),
      heapUsedMB: Number((memory.heapUsed / 1024 / 1024).toFixed(2)),
      heapTotalMB: Number((memory.heapTotal / 1024 / 1024).toFixed(2)),
    },
    cpu: {
      userMs: Number((cpu.user / 1000).toFixed(2)),
      systemMs: Number((cpu.system / 1000).toFixed(2)),
    },
    checks: {
      liveness: 'ok',
      readiness: shuttingDown ? 'draining' : 'ok',
    },
    timestamp: new Date().toISOString(),
  });
});

module.exports = {
  getRoot,
  getHealth,
  setShuttingDown,
};
