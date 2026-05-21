import Joi from 'joi';
export const createJobSchema = Joi.object({
  company_id: Joi.string().max(50).required(),
  category_id: Joi.string().max(50).required(),
  title: Joi.string().min(3).max(150).required(),
  job_type: Joi.string().valid('full-time', 'part-time', 'contract', 'internship').required(),
  experience_level: Joi.string().valid('junior', 'mid', 'senior', 'lead').required(),
  location_type: Joi.string().valid('remote', 'onsite', 'hybrid').required(),
  location_city: Joi.string().max(100),
  salary_min: Joi.number().integer().positive().allow(null),
  salary_max: Joi.number().integer().positive().allow(null)
    .greater(Joi.ref('salary_min')),
  is_salary_visible: Joi.boolean().default(true),
  status: Joi.string().valid('open', 'closed').default('open'),
  description: Joi.string().min(10).required(),
});

export const updateJobSchema = Joi.object({
  company_id: Joi.string().max(50),
  category_id: Joi.string().max(50),
  title: Joi.string().min(3).max(150),
  description: Joi.string().min(10),
  job_type: Joi.string().valid('full-time', 'part-time', 'contract', 'internship'),
  experience_level: Joi.string().valid('junior', 'mid', 'senior', 'lead'),
  location_type: Joi.string().valid('remote', 'on-site', 'hybrid'),
  location_city: Joi.string().max(100),
  salary_min: Joi.number().integer().positive().allow(null),
  salary_max: Joi.number().integer().positive().allow(null),
  is_salary_visible: Joi.boolean(),
  status: Joi.string().valid('open', 'closed'),
}).min(1);