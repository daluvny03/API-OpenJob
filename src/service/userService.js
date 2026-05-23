import bcrypt from 'bcrypt';
import { nanoid } from 'nanoid';
import pool from '../config/db.js';
import { AppError } from '../middleware/errorMiddleware.js';
import { getCache, setCache } from '../utils/cache.js';

export const register = async ({ name, email, password, role }) => {
  const existing = await pool.query(
    'SELECT id FROM users WHERE email = $1',
    [email]
  );

  if (existing.rows.length) {
    throw new AppError('Email already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const id = `user_${nanoid(10)}`;

  const result = await pool.query(
    `INSERT INTO users (id, name, email, password, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, role, created_at`,
    [id, name, email, hashedPassword, role]
  );

  return result.rows[0];
};

export const getUserById = async (id) => {
  const cacheKey = `user:${id}`;
  const cached = await getCache(cacheKey);
  if (cached) {
    return { user: cached, fromCache: true };
  }
  const result = await pool.query(
    `SELECT id, name, email, role, created_at
     FROM users
     WHERE id = $1`,
    [id]
  );
  const user = result.rows[0];

  if (!result.rows.length) {
    throw new AppError('User not found', 404);
  }
  await setCache(cacheKey, user);
  return { user:user, fromCache: false };
};

export const getProfile = async (userId) => {
  const result = await pool.query(
    `SELECT id, name, email, role, created_at
     FROM users
     WHERE id = $1`,
    [userId]
  );

  if (!result.rows.length) {
    throw new AppError('User not found', 404);
  }

  return result.rows[0];
};

export const getProfileApplications = async (userId) => {
  const result = await pool.query(
    `SELECT
       a.id,
       a.user_id,
       a.status,
       a.created_at,
      j.description,
      j.experience_level,
      j.location_type,
      j.status,
       j.id          AS job_id,
       j.title       AS job_title,
       j.salary_max      AS job_salary_max,
       j.salary_min  AS job_salary_min,
       c.id          AS company_id,
       c.description AS company_description,
       c.name        AS company_name,
       c.location    AS company_location
     FROM applications a
     JOIN jobs j        ON a.job_id = j.id
     JOIN companies c   ON j.company_id = c.id
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
    [userId]
  );

  return result.rows;
};

export const getProfileBookmarks = async (userId) => {
  const result = await pool.query(
    `SELECT
       b.id,
       b.created_at,
       j.id          AS job_id,
       j.title       AS job_title,
       j.salary      AS job_salary,
       c.id          AS company_id,
       c.name        AS company_name,
       c.location    AS company_location
     FROM bookmarks b
     JOIN jobs j        ON b.job_id = j.id
     JOIN companies c   ON j.company_id = c.id
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
    [userId]
  );

  return result.rows;
};