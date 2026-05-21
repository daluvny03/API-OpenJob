import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(3).required(),
  role: Joi.string().valid('admin', 'user').default('user'),
});