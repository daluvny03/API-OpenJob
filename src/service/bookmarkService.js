import pool from '../config/db.js';
import { nanoid } from 'nanoid';
import { AppError } from '../middleware/errorMiddleware.js';
import { getCache, setCache } from '../utils/cache.js';

const BOOKMARK_SELECT = `
  SELECT
    b.id,
    b.created_at,
    u.id                  AS user_id,
    u.name                AS user_fullname,
    u.email               AS user_email,
    j.id                  AS job_id,
    j.title               AS job_title,
    j.description         AS job_description,
    j.job_type            AS job_type,
    j.experience_level    AS job_experience_level,
    j.location_type       AS job_location_type,
    j.location_city       AS job_location_city,
    j.salary_min          AS job_salary_min,
    j.salary_max          AS job_salary_max,
    j.status              AS job_status,
    c.id                  AS company_id,
    c.name                AS company_name,
    c.location            AS company_location
  FROM bookmarks b
  JOIN users u     ON b.user_id = u.id
  JOIN jobs j      ON b.job_id = j.id
  JOIN companies c ON j.company_id = c.id
`;

export const createBookmark = async (jobId, userId) => {
  const job = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [jobId]
  );

  if (!job.rows.length) {
    throw new AppError('Job not found', 404);
  }

  const duplicate = await pool.query(
    'SELECT id FROM bookmarks WHERE user_id = $1 AND job_id = $2',
    [userId, jobId]
  );

  if (duplicate.rows.length) {
    throw new AppError('You have already bookmarked this job', 409);
  }

  const id = `bm_${nanoid(10)}`;

  const result = await pool.query(
    `INSERT INTO bookmarks (id, user_id, job_id)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, job_id, created_at`,
    [id, userId, jobId]
  );

  return result.rows[0];
};

export const getBookmarkById = async (jobId, id, userId) => {
  const job = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [jobId]
  );

  if (!job.rows.length) {
    throw new AppError('Job not found', 404);
  }

  const result = await pool.query(
    `${BOOKMARK_SELECT}
     WHERE b.id = $1 AND b.job_id = $2 AND b.user_id = $3`,
    [id, jobId, userId]
  );

  if (!result.rows.length) {
    throw new AppError('Bookmark not found', 404);
  }

  return result.rows[0];
};

export const deleteBookmark = async (jobId, userId) => {
  const job = await pool.query(
    'SELECT id FROM jobs WHERE id = $1',
    [jobId]
  );

  if (!job.rows.length) {
    throw new AppError('Job not found', 404);
  }

  const existing = await pool.query(
    'SELECT id FROM bookmarks WHERE job_id = $1 AND user_id = $2',
    [jobId, userId]
  );

  if (!existing.rows.length) {
    throw new AppError('Bookmark not found', 404);
  }

  await pool.query(
    'DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2',
    [jobId, userId]
  );
};

export const getAllBookmarks = async (userId) => {
  const cacheKey = `bookmark:${userId}`
  const cached = await getCache(cacheKey);
  if(cached){
    return {bookmarks:cached, fromCache:true}
  }
  const result = await pool.query(
    `${BOOKMARK_SELECT}
    WHERE b.user_id=$1
     ORDER BY b.created_at DESC`,[userId]
  );
  const data = result.rows;
  setCache(cacheKey, data);
  return {bookmarks: data, fromCache:false}
};