import pool from '../config/db.js';
import { nanoid } from 'nanoid';
import { AppError } from '../middleware/errorMiddleware.js';

const JOB_SELECT = `
  SELECT
    j.id,
    j.title,
    j.description,
    j.salary_min,
    j.salary_max,
    j.job_type,
    j.experience_level,
    j.location_type,
    j.location_city,
    j.is_salary_visible,
    j.status,
    j.created_at,
    c.id          AS company_id,
    c.name        AS company_name,
    c.location    AS company_location,
    cat.id        AS category_id,
    cat.name      AS category_name
  FROM jobs j
  JOIN companies c    ON j.company_id = c.id
  JOIN categories cat ON j.category_id = cat.id
`;

const checkCompanyExists = async (companyId) => {
  const result = await pool.query(
    'SELECT id FROM companies WHERE id = $1',
    [companyId]
  );
  if (!result.rows.length) {
    throw new AppError('Company not found', 404);
  }
};

const checkCategoryExists = async (categoryId) => {
  const result = await pool.query(
    'SELECT id FROM categories WHERE id = $1',
    [categoryId]
  );
  if (!result.rows.length) {
    throw new AppError('Category not found', 404);
  }
};

export const getAllJobs = async ({ title, 'company-name': companyName }) => {
  const conditions = [];
  const values = [];
  let index = 1;

  if (title) {
    conditions.push(`j.title ILIKE $${index++}`);
    values.push(`%${title}%`);
  }

  if (companyName) {
    conditions.push(`c.name ILIKE $${index++}`);
    values.push(`%${companyName}%`);
  }

  const WHERE = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await pool.query(
    `${JOB_SELECT}
     ${WHERE}
     ORDER BY j.created_at DESC`,
    values
  );

  return result.rows;
};

export const getJobById = async (id) => {
  const result = await pool.query(
    `${JOB_SELECT}
     WHERE j.id = $1`,
    [id]
  );

  if (!result.rows.length) {
    throw new AppError('Job not found', 404);
  }

  return result.rows[0];
};

export const getJobsByCompany = async (companyId) => {
  await checkCompanyExists(companyId);

  const result = await pool.query(
    `${JOB_SELECT}
     WHERE j.company_id = $1
     ORDER BY j.created_at DESC`,
    [companyId]
  );

  return result.rows;
};

export const getJobsByCategory = async (categoryId) => {
  await checkCategoryExists(categoryId);

  const result = await pool.query(
    `${JOB_SELECT}
     WHERE j.category_id = $1
     ORDER BY j.created_at DESC`,
    [categoryId]
  );

  return result.rows;
};

export const createJob = async ({ 
  title, description, job_type, experience_level, location_type, 
  location_city, salary_min, salary_max, is_salary_visible, status, 
  company_id, category_id 
}) => {
  await checkCompanyExists(company_id);
  await checkCategoryExists(category_id);
  const id = `job-${nanoid(16)}`;

  const result = await pool.query(
    `INSERT INTO jobs (
      id, title, description, job_type, experience_level, location_type, 
      location_city, salary_min, salary_max, is_salary_visible, status, 
      company_id, category_id
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id, title, description, job_type, experience_level, location_type, 
               location_city, salary_min, salary_max, is_salary_visible, status, 
               company_id, category_id, created_at`,
    [
      id, title, description, job_type, experience_level, location_type, 
      location_city, salary_min, salary_max, is_salary_visible, status, 
      company_id, category_id
    ]
  );

  return result.rows[0];
};

export const updateJob = async (id, data) => {
  const existing = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Job not found', 404);
  }

  if (data.company_id !== undefined) await checkCompanyExists(data.company_id);
  if (data.category_id !== undefined) await checkCategoryExists(data.category_id);

  const fields = [];
  const values = [];
  let index = 1;

  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      fields.push(`${key} = $${index++}`);
      values.push(value);
    }
  }

  if (fields.length === 0) {
    throw new AppError('No data provided for update', 400);
  }
  values.push(id);

  const result = await pool.query(
    `UPDATE jobs
     SET ${fields.join(', ')}
     WHERE id = $${index}
     RETURNING id, title, description, job_type, experience_level, location_type, 
               location_city, salary_min, salary_max, is_salary_visible, status, 
               company_id, category_id, created_at`,
    values
  );

  return result.rows[0];
};

export const deleteJob = async (id) => {
  const existing = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Job not found', 404);
  }

  await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
};