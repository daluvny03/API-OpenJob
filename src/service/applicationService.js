import { nanoid } from 'nanoid';
import pool from '../config/db.js';
import { AppError } from '../middleware/errorMiddleware.js';

const APPLICATION_SELECT = `
  SELECT
    a.id,
    a.status,
    a.created_at,
    u.id          AS user_id,
    u.name    AS user_fullname,
    u.email       AS user_email,
    j.id          AS job_id,
    j.title       AS job_title,
    j.salary_min      AS job_salary_min,
    j.salary_max      AS job_salary_max,
    c.id          AS company_id,
    c.name        AS company_name,
    c.location    AS company_location
  FROM applications a
  JOIN users u    ON a.user_id = u.id
  JOIN jobs j     ON a.job_id = j.id
  JOIN companies c ON j.company_id = c.id
`;

export const createApplication = async ({ job_id }, userId, status) => {
  const job = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [job_id]
  );

  if (!job.rows.length) {
    throw new AppError('Job not found', 404);
  }

  const duplicate = await pool.query(
    'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2',
    [userId, job_id]
  );

  if (duplicate.rows.length) {
    throw new AppError('You have already applied for this job', 409);
  }
  const id = `app_${nanoid(10)}`;
  const result = await pool.query(
    `INSERT INTO applications (id, user_id, job_id, status)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, job_id, status, created_at`,
    [id, userId, job_id, status || 'pending']
  );

  return result.rows[0];
};

export const getAllApplications = async () => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     ORDER BY a.created_at DESC`
  );

  return result.rows;
};

export const getApplicationById = async (id) => {
  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.id = $1`,
    [id]
  );

  if (!result.rows.length) {
    throw new AppError('Application not found', 404);
  }

  return result.rows[0];
};

export const getApplicationsByUser = async (userId) => {
  const user = await pool.query(
    'SELECT id FROM users WHERE id = $1',
    [userId]
  );

  if (!user.rows.length) {
    throw new AppError('User not found', 200);
  }

  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
    [userId]
  );

  return result.rows;
};

export const getApplicationsByJob = async (jobId) => {
  const job = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [jobId]
  );

  if (!job.rows.length) {
    throw new AppError('Job not found', 200);
  }

  const result = await pool.query(
    `${APPLICATION_SELECT}
     WHERE a.job_id = $1
     ORDER BY a.created_at DESC`,
    [jobId]
  );

  return result.rows;
};

export const updateApplication = async (id, { status }, userId) => {
  const existing = await pool.query(
    'SELECT id, user_id FROM applications WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Application not found', 404);
  }

  if (existing.rows[0].user_id !== userId) {
    throw new AppError('You are not authorized to update this application', 403);
  }

  const result = await pool.query(
    `UPDATE applications
     SET status = $1
     WHERE id = $2
     RETURNING id, user_id, job_id, status, created_at`,
    [status, id]
  );

  return result.rows[0];
};

export const deleteApplication = async (id, userId) => {
  const existing = await pool.query(
    'SELECT id, user_id FROM applications WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Application not found', 404);
  }

  if (existing.rows[0].user_id !== userId) {
    throw new AppError('You are not authorized to delete this application', 403);
  }

  await pool.query('DELETE FROM applications WHERE id = $1', [id]);
};