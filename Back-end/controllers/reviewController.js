const crypto = require('crypto');
const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());

// POST /api/reviews
// Only a guest who has a booking at the hotel can review it (same rule as the front-end).
exports.create = async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || '').trim();
  const email = String(b.email || '').trim().toLowerCase();
  const text = String(b.text || '').trim();
  const rating = Number(b.rating);
  const breakdown = Array.isArray(b.breakdown) ? b.breakdown.map(Number) : [];

  const errors = [];
  if (!b.hotelId) errors.push('Hotel is required.');
  if (!name || name.length > 60) errors.push('Name is required (max 60 characters).');
  if (!isEmail(email)) errors.push('Please sign in with your email to write a review.');
  if (!text || text.length > 600) errors.push('Review text is required (max 600 characters).');
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('Rating must be 1 to 5.');
  if (breakdown.length !== 4 || breakdown.some(n => !Number.isInteger(n) || n < 1 || n > 5)) {
    errors.push('Score breakdown must have 4 values from 1 to 5.');
  }
  if (errors.length) throw new HttpError(400, errors.join(' '));

  const { rowCount: stayed } = await pool.query(
    'SELECT 1 FROM bookings WHERE hotel_id = $1 AND email = $2 LIMIT 1', [b.hotelId, email]
  );
  if (!stayed) throw new HttpError(403, 'Only guests who booked this hotel can write a review.');

  const id = /^[\w-]{1,64}$/.test(b.id || '') ? b.id : `review-${crypto.randomUUID()}`;
  try {
    const { rows: [saved] } = await pool.query(
      `INSERT INTO reviews (id, hotel_id, name, email, text, rating, breakdown)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id, hotel_id AS "hotelId", name, email, text, rating, breakdown, created_at AS "createdAt"`,
      [id, b.hotelId, name, email, text, rating, breakdown]
    );
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === '23505') throw new HttpError(409, 'You have already reviewed this hotel.');
    throw err;
  }
};
