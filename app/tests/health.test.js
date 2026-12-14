process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('../src/app');
const { setShuttingDown } = require('../src/controllers/health.controller');

describe('System & Health Endpoints', () => {
  afterEach(() => {
    setShuttingDown(false);
  });

  test('GET / returns API metadata, directory, and X-Response-Time header', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.endpoints).toEqual({
      health: '/health',
      users: '/users',
      metrics: '/metrics',
      docs: '/api-docs',
    });
    expect(res.headers['x-request-id']).toBeDefined();
    expect(res.headers['x-response-time']).toMatch(/^\d+\.\d{2}ms$/);
  });

  test('GET / echoes incoming X-Request-Id header', async () => {
    const res = await request(app).get('/').set('X-Request-Id', 'trace-12345');

    expect(res.status).toBe(200);
    expect(res.headers['x-request-id']).toBe('trace-12345');
  });

  test('GET /health returns 200 ok with memory, cpu, pid, and nodeVersion', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.pid).toBe(process.pid);
    expect(res.body.nodeVersion).toBe(process.version);
    expect(res.body.checks).toEqual({
      liveness: 'ok',
      readiness: 'ok',
    });
    expect(res.body.memory.rssMB).toBeGreaterThan(0);
    expect(typeof res.body.cpu.userMs).toBe('number');
    expect(typeof res.body.cpu.systemMs).toBe('number');
    expect(typeof res.body.uptimeSeconds).toBe('number');
  });

  test('POST /users with malformed JSON returns 400 Invalid JSON payload', async () => {
    const res = await request(app)
      .post('/users')
      .set('Content-Type', 'application/json')
      .send('{"name": "broken json"');

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Invalid JSON payload');
  });

  test('GET /health returns 503 draining during graceful shutdown', async () => {
    setShuttingDown(true);
    const res = await request(app).get('/health');

    expect(res.status).toBe(503);
    expect(res.body.status).toBe('draining');
    expect(res.body.checks.readiness).toBe('draining');
  });

  test('GET /api-docs.json serves OpenAPI 3.0.3 spec', async () => {
    const res = await request(app).get('/api-docs.json');

    expect(res.status).toBe(200);
    expect(res.body.openapi).toBe('3.0.3');
    expect(res.body.paths['/users']).toBeDefined();
    expect(res.body.paths['/health']).toBeDefined();
  });

  test('GET /non-existent returns 404 JSON error', async () => {
    const res = await request(app).get('/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('/does-not-exist');
  });
});
