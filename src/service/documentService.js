import fs from 'fs';
import path from 'path';
import pool from '../config/db.js';
import { AppError } from '../middleware/errorMiddleware.js';

export const getAllDocuments = async () => {
  const result = await pool.query(
    `SELECT
       d.id,
       d.filename,
       d.filepath,
       d.created_at,
       u.id       AS user_id,
       u.fullname AS user_fullname,
       u.email    AS user_email
     FROM documents d
     JOIN users u ON d.user_id = u.id
     ORDER BY d.created_at DESC`
  );

  return result.rows;
};

export const getDocumentById = async (id) => {
  const result = await pool.query(
    `SELECT
       d.id,
       d.filename,
       d.filepath,
       d.created_at,
       u.id       AS user_id,
       u.fullname AS user_fullname,
       u.email    AS user_email
     FROM documents d
     JOIN users u ON d.user_id = u.id
     WHERE d.id = $1`,
    [id]
  );

  if (!result.rows.length) {
    throw new AppError('Document not found', 404);
  }

  return result.rows[0];
};

export const uploadDocument = async (file, userId) => {
  if (!file) {
    throw new AppError('No file uploaded', 400);
  }

  const { originalname, path: filepath } = file;

  const result = await pool.query(
    `INSERT INTO documents (user_id, filename, filepath)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, filename, filepath, created_at`,
    [userId, originalname, filepath]
  );

  return result.rows[0];
};

export const deleteDocument = async (id, userId) => {
  const existing = await pool.query(
    'SELECT id, user_id, filepath FROM documents WHERE id = $1',
    [id]
  );

  if (!existing.rows.length) {
    throw new AppError('Document not found', 404);
  }

  if (existing.rows[0].user_id !== userId) {
    throw new AppError('You are not authorized to delete this document', 403);
  }

  const filepath = existing.rows[0].filepath;

  try {
    fs.unlinkSync(path.resolve(filepath));
  } catch (err) {
    console.warn(`[WARN] File not found on disk: ${filepath}`);
  }

  await pool.query('DELETE FROM documents WHERE id = $1', [id]);
};