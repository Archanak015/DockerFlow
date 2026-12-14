const express = require('express');
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/user.controller');
const validate = require('../middleware/validate');
const {
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
} = require('../models/user.model');

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', validate(userIdParamSchema, 'params'), getUserById);
router.post('/', validate(createUserSchema, 'body'), createUser);
router.put(
  '/:id',
  validate(userIdParamSchema, 'params'),
  validate(updateUserSchema, 'body'),
  updateUser,
);
router.delete('/:id', validate(userIdParamSchema, 'params'), deleteUser);

module.exports = router;
