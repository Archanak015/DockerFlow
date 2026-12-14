process.env.NODE_ENV = 'test';

const errorHandler = require('../src/middleware/errorHandler');
const asyncHandler = require('../src/middleware/asyncHandler');
const ApiError = require('../src/utils/apiError');
const { sendSuccess } = require('../src/utils/apiResponse');

describe('Middleware Unit Tests', () => {
  test('errorHandler handles unexpected 500 errors', () => {
    const req = { method: 'GET', originalUrl: '/boom', id: 'req-1' };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    errorHandler(new Error('Unexpected failure'), req, res, jest.fn());

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        message: 'Unexpected failure',
        requestId: 'req-1',
      }),
    );
  });

  test('errorHandler preserves ApiError statusCode and details', () => {
    const req = { method: 'POST', originalUrl: '/users' };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    const err = new ApiError(400, 'Bad input', [{ field: 'name', message: 'Required' }]);
    errorHandler(err, req, res, jest.fn());

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: false,
        message: 'Bad input',
        errors: [{ field: 'name', message: 'Required' }],
      }),
    );
  });

  test('errorHandler masks 500 message in production mode', () => {
    jest.isolateModules(() => {
      process.env.NODE_ENV = 'production';
      const prodErrorHandler = require('../src/middleware/errorHandler');
      const req = { method: 'GET', originalUrl: '/secret', id: 'req-prod' };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };

      prodErrorHandler(new Error('Sensitive DB detail'), req, res, jest.fn());

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          message: 'Internal server error',
        }),
      );
      process.env.NODE_ENV = 'test';
    });
  });

  test('errorHandler defaults missing statusCode to 500', () => {
    const req = { method: 'GET', originalUrl: '/oops' };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    errorHandler({}, req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(500);
  });

  test('sendSuccess omits data and meta when null', () => {
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    sendSuccess(res, 200, 'Done');
    expect(res.status).toHaveBeenCalledWith(200);
    const payload = res.json.mock.calls[0][0];
    expect(payload.success).toBe(true);
    expect(payload.data).toBeUndefined();
    expect(payload.meta).toBeUndefined();
  });

  test('env parses custom numeric and boolean values', () => {
    const originalEnv = { ...process.env };
    jest.isolateModules(() => {
      process.env.PORT = '4500';
      process.env.RATE_LIMIT_MAX = 'not-a-number';
      process.env.NODE_ENV = 'production';
      process.env.METRICS_ENABLED = 'false';
      process.env.LOG_TO_FILE = 'true';
      const env = require('../src/config/env');

      expect(env.port).toBe(4500);
      expect(env.rateLimitMax).toBe(100);
      expect(env.isProduction).toBe(true);
      expect(env.metricsEnabled).toBe(false);
      expect(env.logToFile).toBe(true);
    });
    process.env = originalEnv;
  });

  test('asyncHandler forwards rejected promises to next()', async () => {
    const boom = new Error('Async boom');
    const next = jest.fn();
    const wrapped = asyncHandler(async () => {
      throw boom;
    });

    await wrapped({}, {}, next);
    await new Promise((resolve) => setImmediate(resolve));

    expect(next).toHaveBeenCalledWith(boom);
  });
});
