process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('../src/app');

describe('Prometheus Metrics Endpoint', () => {
  test('GET /metrics exposes Prometheus formatted metrics', async () => {
    await request(app).get('/health');
    await request(app).get('/users');

    const res = await request(app).get('/metrics');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/plain');
    expect(res.text).toContain('http_requests_total');
    expect(res.text).toContain('http_request_duration_seconds');
    expect(res.text).toContain('node_app_process_cpu_user_seconds_total');
    expect(res.text).toContain('app_users_total');
  });
});
