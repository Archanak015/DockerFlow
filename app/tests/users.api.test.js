process.env.NODE_ENV = 'test';

const request = require('supertest');
const app = require('../src/app');
const userService = require('../src/services/user.service');

describe('Users REST API Integration Tests', () => {
  beforeEach(() => {
    userService.reset();
  });

  test('GET /users returns seeded list of users', async () => {
    const res = await request(app).get('/users');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBe(3);
    expect(res.body.meta.total).toBe(3);
  });

  test('GET /users/:id returns an existing user', async () => {
    const res = await request(app).get('/users/1');

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe('1');
    expect(res.body.data.name).toBe('Aarav Sharma');
  });

  test('GET /users/:id returns 404 when user does not exist', async () => {
    const res = await request(app).get('/users/non-existent');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('POST /users creates a new user with valid payload', async () => {
    const res = await request(app).post('/users').send({
      name: 'Priya Nair',
      email: 'PRIYA.NAIR@EXAMPLE.COM',
      role: 'engineer',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.email).toBe('priya.nair@example.com');
  });

  test('POST /users returns 400 for invalid payload', async () => {
    const res = await request(app).post('/users').send({
      name: 'A',
      email: 'not-an-email',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.length).toBeGreaterThanOrEqual(2);
  });

  test('POST /users returns 409 for duplicate email', async () => {
    const res = await request(app).post('/users').send({
      name: 'Duplicate User',
      email: 'aarav.sharma@example.com',
    });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  test('PUT /users/:id updates user fields', async () => {
    const res = await request(app).put('/users/2').send({
      name: 'Maya P. Rao',
      role: 'admin',
    });

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Maya P. Rao');
    expect(res.body.data.role).toBe('admin');
  });

  test('PUT /users/:id returns 400 for empty update body', async () => {
    const res = await request(app).put('/users/2').send({});

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('PUT /users/:id returns 409 when changing email to an existing user email', async () => {
    const res = await request(app).put('/users/2').send({
      email: 'aarav.sharma@example.com',
    });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  test('PUT /users/:id returns 404 when user does not exist', async () => {
    const res = await request(app).put('/users/missing').send({ name: 'Ghost' });

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('DELETE /users/:id deletes user and removes it from store', async () => {
    const deleteRes = await request(app).delete('/users/3');
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.data.id).toBe('3');

    const getRes = await request(app).get('/users/3');
    expect(getRes.status).toBe(404);
  });

  test('DELETE /users/:id returns 404 when user does not exist', async () => {
    const res = await request(app).delete('/users/missing');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
