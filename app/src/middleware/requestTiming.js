/**
 * Measures request execution duration using a monotonic high-resolution timer
 * and exposes the elapsed milliseconds via the `X-Response-Time` header.
 */
const requestTiming = (req, res, next) => {
  const start = process.hrtime.bigint();

  const originalWriteHead = res.writeHead;
  res.writeHead = function writeHeadWithTiming(...args) {
    if (!res.headersSent) {
      const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
      res.setHeader('X-Response-Time', `${durationMs.toFixed(2)}ms`);
    }
    return originalWriteHead.apply(this, args);
  };

  return next();
};

module.exports = requestTiming;
