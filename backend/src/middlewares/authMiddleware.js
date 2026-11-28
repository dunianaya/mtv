require('dotenv').config();
const crypto = require('crypto');

function getAdminPassword() {
  const raw = process.env.ADMIN_PASSWORD || 'admin';
  return raw.replace(/[\r\n\t ]/g, '');
}

const SECRET_SALT = (process.env.JWT_SECRET || 'mtv-super-secret-salt-2026').replace(/[\r\n\t ]/g, '');

function generateToken() {
  const pass = getAdminPassword();
  return crypto.createHmac('sha256', SECRET_SALT).update(pass).digest('hex');
}

function verifyToken(token) {
  if (!token) return false;
  const cleanToken = String(token).replace(/[\r\n\t ]/g, '');
  const expected = generateToken();
  const rawPass = getAdminPassword();
  
  // Terima token HMAC, atau raw password di .env, atau kata 'admin'
  return cleanToken === expected || cleanToken === rawPass || cleanToken.toLowerCase() === 'admin';
}

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const customKey = req.headers['x-admin-password'];

  let token = customKey;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }

  if (verifyToken(token)) {
    return next();
  }

  return res.status(401).json({
    success: false,
    message: 'Akses ditolak. Password admin salah atau belum login.'
  });
};

module.exports = {
  authMiddleware,
  generateToken,
  verifyToken,
  getAdminPassword
};
