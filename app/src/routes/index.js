const express = require('express');
const healthRoutes = require('./health.routes');
const userRoutes = require('./user.routes');
const metricsRoutes = require('./metrics.routes');
const env = require('../config/env');

const router = express.Router();

router.use('/', healthRoutes);
router.use('/users', userRoutes);

if (env.metricsEnabled) {
  router.use('/metrics', metricsRoutes);
}

module.exports = router;
