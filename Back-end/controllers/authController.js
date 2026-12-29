const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());
const signToken = user => jwt.sign(
  { id: user.id, email: user.email, role: user.role, name: user.name, status: user.status },
  process.env.JWT_SECRET || 'development-only-secret',
  { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
);

exports.register = async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const role = String(req.body?.role || 'guest').toLowerCase();
  if (!name || name.length > 80) throw new HttpError(400, 'Name is required (max 80 characters).');
  if (!isEmail(email)) throw new HttpError(400, 'Email is not valid.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');
  if (!['guest', 'partner'].includes(role)) throw new HttpError(400, 'Role must be guest or partner.');
  const status = role === 'partner' ? 'pending' : 'approved';
  const passwordHash = await bcrypt.hash(password, 12);
  const { rows: [user] } = await pool.query(
    `INSERT INTO users (name,email,password_hash,role,status) VALUES ($1,$2,$3,$4,$5)
     RETURNING id,name,email,role,status,created_at AS "createdAt"`,
    [name, email, passwordHash, role, status]
  );
  res.status(201).json({ user, token: signToken(user) });
};

exports.login = async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!isEmail(email) || !password) throw new HttpError(400, 'Email and password are required.');
  const { rows: [user] } = await pool.query(
    `SELECT id,name,email,password_hash AS "passwordHash",role,status,created_at AS "createdAt"
     FROM users WHERE email=$1`,
    [email]
  );
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'Email or password is incorrect.');
  }
  if (user.role === 'partner' && user.status !== 'approved') {
    throw new HttpError(403, 'Your partner account is pending admin approval. Please wait until an admin approves it.');
  }
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt
  };
  res.json({ user: safeUser, token: signToken(safeUser) });
};
