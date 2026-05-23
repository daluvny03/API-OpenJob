import pool from '../config/db.js';
import { nanoid } from 'nanoid';
import { AppError } from '../middleware/errorMiddleware.js';

export const getAllCategories = async () => {
  const result = await pool.query(
    `SELECT id, name, deskripsi, created_at
     FROM categories
     ORDER BY name ASC`
  );

  return result.rows;
};

export const getCategoryById = async (id) => {
  const result = await pool.query(
    `SELECT id, name, created_at
     FROM categories
     WHERE id = $1`,
    [id]
  );

  if (!result.rows.length) {
    throw new AppError('Category not found', 404);
  }

  return result.rows[0];
};

export const createCategory = async ({ name }) => {
  const existing = await pool.query(
    'SELECT id FROM categories WHERE LOWER(name) = LOWER($1)',
    [name]
  );

  if (existing.rows.length) {
    throw new AppError('Category name already exists', 409);
  }

  const id = `category-${nanoid(16)}`;

  const result = await pool.query(
    `INSERT INTO categories (id, name)
     VALUES ($1, $2)
     RETURNING id, name, created_at`,
    [id, name]
  );

  return result.rows[0];
};

export const updateCategory = async (id, { name }) => {
  const existing = await pool.query(
    'SELECT id FROM categories WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Category not found', 404);
  }

  const conflict = await pool.query(
    'SELECT id FROM categories WHERE LOWER(name) = LOWER($1) AND id != $2',
    [name, id]
  );

  if (conflict.rows.length) {
    throw new AppError('Category name already exists', 409);
  }

  const result = await pool.query(
    `UPDATE categories
     SET name = $1
     WHERE id = $2
     RETURNING id, name, created_at`,
    [name, id]
  );

  return result.rows[0];
};

export const deleteCategory = async (id) => {
  const existing = await pool.query(
    'SELECT id FROM categories WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Category not found', 404);
  }

  const usedByJobs = await pool.query(
    'SELECT id FROM jobs WHERE category_id = $1 LIMIT 1',
    [id]
  );

  if (usedByJobs.rows.length) {
    throw new AppError(
      'Category cannot be deleted because it is still used by one or more jobs',
      409
    );
  }

  await pool.query('DELETE FROM categories WHERE id = $1', [id]);
};