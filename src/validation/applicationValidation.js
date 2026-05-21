import Joi from 'joi';

export const createApplicationSchema = Joi.object({
    user_id: Joi.required(),
  job_id: Joi.required(),
    status: Joi.string()
    .valid('pending', 'accepted', 'rejected')

});

export const updateApplicationSchema = Joi.object({
  status: Joi.string()
    .valid('pending', 'accepted', 'rejected')
    .required(),
});