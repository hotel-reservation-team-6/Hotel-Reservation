const jwt = require('jsonwebtoken');
const { HttpError } = require('../utils/errors');

function requireAuth(req, res, next) {
  const header = String(req.headers.authorization || '');
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return next(new HttpError(401, 'Authentication required.'));
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'development-only-secret');
    next();
  } catch (error) {
    next(new HttpError(401, 'Invalid or expired token.'));
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new HttpError(403, 'You do not have permission for this action.'));
    }
    if (req.user.role === 'partner' && req.user.status !== 'approved') {
      return next(new HttpError(403, 'Your partner account is pending admin approval. Please wait until an admin approves it.'));
    }
    next();
  };
}

module.exports = { requireAuth, requireRole };
