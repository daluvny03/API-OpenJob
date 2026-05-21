import pool from '../config/db.js';
import { nanoid } from 'nanoid';
import { AppError } from '../middleware/errorMiddleware.js';

export const createCompany = async ({ name, description, location }, userId) => {
  const id = `company-${nanoid(16)}`;

  const result = await pool.query(
    `INSERT INTO companies
     VALUES($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
     RETURNING *`,
    [id, name, description, location, userId]
  );

  return result.rows[0];
};

export const getAllCompanies = async () => {
  const result = await pool.query(
    `SELECT * FROM companies
     ORDER BY created_at DESC`
  );

  return result.rows;
};

export const getCompanyById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM companies WHERE id = $1',
    [id]
  );

  if (!result.rowCount) {
    throw new AppError('Company not found', 404);
  }

  return result.rows[0];
};

export const updateCompany = async (id, { name, description, location }) => {
  const result = await pool.query(
    `UPDATE companies
     SET
       name = $1,
       description = $2,
       location = $3
     WHERE id = $4
     RETURNING *`,
    [name, description, location, id]
  );

  if (!result.rowCount) {
    throw new AppError('Company not found', 404);
  }

  return result.rows[0];
};

export const deleteCompany = async (id) => {
  const result = await pool.query(
    `DELETE FROM companies
     WHERE id = $1
     RETURNING id`,
    [id]
  );

  if (!result.rowCount) {
    throw new AppError('Company not found', 404);
  }
};