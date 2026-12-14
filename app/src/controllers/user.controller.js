const userService = require('../services/user.service');
const asyncHandler = require('../middleware/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.findAll();
  return sendSuccess(res, 200, 'Users retrieved successfully', users, {
    total: users.length,
  });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.params.id);
  return sendSuccess(res, 200, 'User retrieved successfully', user);
});

const createUser = asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  return sendSuccess(res, 201, 'User created successfully', user);
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.update(req.params.id, req.body);
  return sendSuccess(res, 200, 'User updated successfully', user);
});

const deleteUser = asyncHandler(async (req, res) => {
  const deleted = await userService.delete(req.params.id);
  return sendSuccess(res, 200, 'User deleted successfully', deleted);
});

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
