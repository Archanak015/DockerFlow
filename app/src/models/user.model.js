const { z } = require('zod');

const USER_ROLES = ['admin', 'engineer', 'viewer'];

const createUserSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().toLowerCase().email('A valid email address is required'),
  role: z.enum(USER_ROLES).optional().default('engineer'),
});

const updateUserSchema = z
  .object({
    name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80).optional(),
    email: z.string().trim().toLowerCase().email('A valid email address is required').optional(),
    role: z.enum(USER_ROLES).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field (name, email, or role) must be provided',
  });

const userIdParamSchema = z.object({
  id: z.string().trim().min(1, 'User ID is required'),
});

module.exports = {
  USER_ROLES,
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
};
