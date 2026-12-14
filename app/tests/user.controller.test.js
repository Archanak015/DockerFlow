process.env.NODE_ENV = 'test';

const userController = require('../src/controllers/user.controller');
const userService = require('../src/services/user.service');

jest.mock('../src/services/user.service');

const createMockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('UserController Unit Tests', () => {
  test('getUsers returns 200 with users list and total meta', async () => {
    const mockUsers = [{ id: '1', name: 'Test User', email: 'test@example.com', role: 'admin' }];
    userService.findAll.mockResolvedValue(mockUsers);
    const res = createMockRes();
    const next = jest.fn();

    await userController.getUsers({}, res, next);
    await new Promise((resolve) => setImmediate(resolve));

    expect(userService.findAll).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        success: true,
        data: mockUsers,
        meta: { total: 1 },
      }),
    );
  });

  test('getUserById returns 200 with user payload', async () => {
    const mockUser = { id: '42', name: 'Jane Doe', email: 'jane@example.com', role: 'engineer' };
    userService.findById.mockResolvedValue(mockUser);
    const res = createMockRes();

    await userController.getUserById({ params: { id: '42' } }, res, jest.fn());
    await new Promise((resolve) => setImmediate(resolve));

    expect(userService.findById).toHaveBeenCalledWith('42');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ data: mockUser }));
  });

  test('createUser returns 201 with created user', async () => {
    const body = { name: 'Dev Ops', email: 'devops@example.com', role: 'engineer' };
    const created = { id: 'new-1', ...body };
    userService.create.mockResolvedValue(created);
    const res = createMockRes();

    await userController.createUser({ body }, res, jest.fn());
    await new Promise((resolve) => setImmediate(resolve));

    expect(userService.create).toHaveBeenCalledWith(body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ data: created }));
  });

  test('updateUser returns 200 with updated user', async () => {
    const updated = { id: '1', name: 'Updated', email: 'u@example.com', role: 'admin' };
    userService.update.mockResolvedValue(updated);
    const res = createMockRes();

    await userController.updateUser({ params: { id: '1' }, body: { name: 'Updated' } }, res, jest.fn());
    await new Promise((resolve) => setImmediate(resolve));

    expect(userService.update).toHaveBeenCalledWith('1', { name: 'Updated' });
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('deleteUser returns 200 with deleted user', async () => {
    const deleted = { id: '1', name: 'Gone', email: 'gone@example.com', role: 'viewer' };
    userService.delete.mockResolvedValue(deleted);
    const res = createMockRes();

    await userController.deleteUser({ params: { id: '1' } }, res, jest.fn());
    await new Promise((resolve) => setImmediate(resolve));

    expect(userService.delete).toHaveBeenCalledWith('1');
    expect(res.status).toHaveBeenCalledWith(200);
  });
});
