const jwt = require('jsonwebtoken');

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
    console.warn('⚠️  JWT_SECRET is not set in production environment! Set JWT_SECRET in your hosting dashboard.');
  }
  return process.env.JWT_SECRET || 'mountreach_jwt_secret_key_123';
};

const generateToken = (userId, expiresIn = process.env.JWT_EXPIRE || '24h') => {
  return jwt.sign(
    { id: userId, userId },
    getJwtSecret(),
    { expiresIn }
  );
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
};
