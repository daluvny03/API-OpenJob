import fs from 'fs';
import path from 'path';
import pool from '../config/db.js';
import { AppError } from '../middleware/errorMiddleware.js';

export const getAllDocuments = async () => {
  const result = await pool.query(
    `SELECT
       d.documentid,
       d.filename,
       d.filepath,
       d.created_at,
       d.size,
       u.id       AS user_id,
       u.name AS user_fullname,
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
       d.documentid,
       d.filename,
       d.filepath,
       d.created_at,
       u.id       AS user_id,
       u.name AS user_fullname,
       u.email    AS user_email
     FROM documents d
     JOIN users u ON d.user_id = u.id
     WHERE d.documentid = $1`,
    [id]
  );

  if (!result.rows.length) {
    throw new AppError('Document not found', 404);
  }

  return result.rows[0];
};

export const resolveDocumentPath = (storedPath) => {
  const safeName = path.basename(storedPath);

  const uploadDir = path.resolve('uploads');
  const fullPath = path.join(uploadDir, safeName);

  if (!fullPath.startsWith(uploadDir)) {
    throw new AppError('Invalid file path', 400);
  }

  if (!fs.existsSync(fullPath)) {
    throw new AppError('File not found on server', 404);
  }
  return fullPath;
};

export const uploadDocument = async (file, userId) => {
  if (!file) {
    throw new AppError('File is required', 400);
  }

  const { originalname, path: filepath } = file;
  const size = file.size || 0;

  if (size > 5 * 1024 * 1024) {
    try {
      fs.unlinkSync(path.resolve(filepath));
    } catch (_) {} 
  }
  const id = `doc_${Date.now()}_${Math.round(Math.random() * 1e9)}`;
  const result = await pool.query(
    `INSERT INTO documents (documentId, user_id, filename, filepath, size)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING documentId, user_id, filename, filepath, created_at, size`,
    [id, userId, originalname, filepath, size]
  );

  return result.rows[0];
};

export const deleteDocument = async (id, userId) => {
  const existing = await pool.query(
    'SELECT documentid, user_id, filepath FROM documents WHERE documentid = $1',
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

  await pool.query('DELETE FROM documents WHERE documentid = $1', [id]);
};