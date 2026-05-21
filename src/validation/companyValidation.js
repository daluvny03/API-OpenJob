import Joi from 'joi';

export const createCompanySchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(10).required(),
  location: Joi.string().min(2).max(100).required(),
});

export const updateCompanySchema = Joi.object({
  name: Joi.string().min(2).max(100),
  description: Joi.string().min(10),
  location: Joi.string().min(2).max(100),
}).min(1);