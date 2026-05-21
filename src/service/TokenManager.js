import jwt from 'jsonwebtoken';

const _getKey = (keyName) => {
  const key = process.env[keyName];
  if (!key) {
    const err = new Error(`${keyName} is not set. Create a .env with ${keyName} or set the environment variable.`);
    err.statusCode = 500;
    throw err;
  }
  return key;
};

const TokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, _getKey('ACCESS_TOKEN_KEY'), {
      expiresIn: '3h',
    }),

  generateRefreshToken: (payload) =>
    jwt.sign(payload, _getKey('REFRESH_TOKEN_KEY')),

  verifyRefreshToken: (refreshToken) =>
    jwt.verify(refreshToken, _getKey('REFRESH_TOKEN_KEY')),
};

export default TokenManager;