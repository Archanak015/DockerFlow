const sendSuccess = (res, statusCode, message, data = null, meta = null) => {
  const payload = {
    success: true,
    message,
    ...(data !== null ? { data } : {}),
    ...(meta !== null ? { meta } : {}),
    timestamp: new Date().toISOString(),
  };

  return res.status(statusCode).json(payload);
};

module.exports = { sendSuccess };
