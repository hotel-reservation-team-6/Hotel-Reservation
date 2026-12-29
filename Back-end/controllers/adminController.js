const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());

exports.listPartners = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT u.id,u.name,u.email,u.role,u.created_at AS "createdAt",COUNT(h.id)::int AS "hotelCount"
     FROM users u LEFT JOIN hotels h ON h.partner_id=u.id
     WHERE u.role='partner' GROUP BY u.id ORDER BY u.created_at DESC`
  );
  res.json(rows);
};

exports.createPartner = async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || 'partner123');
  if (!name || !isEmail(email)) throw new HttpError(400, 'Name and a valid email are required.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');
  const passwordHash = await bcrypt.hash(password, 12);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [user] } = await client.query(
      `INSERT INTO users (name,email,password_hash,role) VALUES ($1,$2,$3,'partner')
       RETURNING id,name,email,role,created_at AS "createdAt"`,
      [name, email, passwordHash]
    );
    let hotel = null;
    if (req.body?.hotelName && req.body?.provinceId) {
      const status = req.body.status === 'approved' ? 'approved' : 'pending';
      const id = `h-partner-${user.id}-${Date.now()}`;
      const { rows: [savedHotel] } = await client.query(
        `INSERT INTO hotels (id,province_id,name,description,star_rating,price_from,emoji,address,phone,partner_id,status)
         VALUES ($1,$2,$3,$4,3,0,'🏨',$5,'',$6,$7)
         RETURNING id,province_id AS "provinceId",name,description,address,status,partner_id AS "partnerId"`,
        [id, req.body.provinceId, String(req.body.hotelName).trim(), String(req.body.description || '').trim(), String(req.body.address || '').trim(), user.id, status]
      );
      hotel = savedHotel;
    }
    await client.query('COMMIT');
    res.status(201).json({ user, hotel });
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
};

exports.updateHotelStatus = async (req, res) => {
  const status = req.body?.status;
  if (!['pending', 'approved'].includes(status)) throw new HttpError(400, 'Status must be pending or approved.');
  const { rows: [hotel] } = await pool.query(
    `UPDATE hotels SET status=$2 WHERE id=$1 RETURNING id,name,status,partner_id AS "partnerId"`,
    [req.params.id, status]
  );
  if (!hotel) throw new HttpError(404, 'Hotel not found.');
  res.json(hotel);
};
