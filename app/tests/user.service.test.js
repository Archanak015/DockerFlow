process.env.NODE_ENV = 'test';

const userService = require('../src/services/user.service');
const ApiError = require('../src/utils/apiError');

describe('UserService Unit Tests', () => {
  beforeEach(() => {
    userService.reset();
  });

  test('creates user with default role when omitted', async () => {
    const user = await userService.create({
      name: 'Rohan Verma',
      email: 'rohan.verma@example.com',
    });

    expect(user.role).toBe('engineer');
    expect(user.createdAt).toBeDefined();
    expect(user.updatedAt).toBeDefined();
  });

  test('throws ApiError 404 for unknown user id', async () => {
    await expect(userService.findById('unknown-id')).rejects.toBeInstanceOf(ApiError);
    await expect(userService.findById('unknown-id')).rejects.toMatchObject({ statusCode: 404 });
  });

  test('allows updating a user with the same email', async () => {
    const updated = await userService.update('1', {
      email: 'aarav.sharma@example.com',
      name: 'Aarav S.',
    });

    expect(updated.name).toBe('Aarav S.');
    expect(updated.email).toBe('aarav.sharma@example.com');
  });
});
