import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { AppError } from '../middleware/errorMiddleware.js';


const generateAccessToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.ACCESS_TOKEN_KEY,
    { expiresIn: '3h' }
  );
};

const generateRefreshToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.REFRESH_TOKEN_KEY,
    { expiresIn: '7d' }
  );
};


export const login = async ({ email, password }) => {
  const result = await pool.query(
    'SELECT id, name, email, password FROM users WHERE email = $1',
    [email]
  );

  const user = result.rows[0];
  if (!user) throw new AppError('Invalid email or password', 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError('Invalid email or password', 401);

  const accessToken = generateAccessToken(user.id);
  const refreshToken = generateRefreshToken(user.id);

  await pool.query(
    'INSERT INTO authentications (token) VALUES ($1)',
    [refreshToken]
  );

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

export const refresh = async ({ refreshToken }) => {
  const result = await pool.query(
    'SELECT token FROM authentications WHERE token = $1',
    [refreshToken]
  );

  if (!result.rows.length) {
    throw new AppError('Refresh token not found', 400);
  }

  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
  } catch (err) {
    throw new AppError('Refresh token is invalid or expired', 401);
  }

  const accessToken = generateAccessToken(decoded.id);

  return { accessToken };
};

export const logout = async ({ refreshToken }) => {
  const result = await pool.query(
    'SELECT token FROM authentications WHERE token = $1',
    [refreshToken]
  );

  if (!result.rows.length) {
    throw new AppError('Refresh token not found', 401);
  }

  await pool.query(
    'DELETE FROM authentications WHERE token = $1',
    [refreshToken]
  );
};