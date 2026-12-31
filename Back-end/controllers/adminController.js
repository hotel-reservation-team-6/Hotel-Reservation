const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim());

exports.listPartners = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT u.id,u.name,u.email,u.role,u.status,u.created_at AS "createdAt",
            COUNT(DISTINCT h.id)::int AS "hotelCount",
            COALESCE(SUM((SELECT COUNT(*) FROM rooms r WHERE r.hotel_id=h.id)),0)::int AS "roomCount",
            COALESCE(json_agg(json_build_object(
              'id',h.id,'name',h.name,'provinceId',h.province_id,
              'provinceName',p.name_en,'status',h.status,'roomCount',
              (SELECT COUNT(*)::int FROM rooms r WHERE r.hotel_id=h.id)
            ) ORDER BY h.seq) FILTER (WHERE h.id IS NOT NULL),'[]') AS hotels
     FROM users u
     LEFT JOIN hotels h ON h.partner_id=u.id
     LEFT JOIN provinces p ON p.id=h.province_id
     WHERE u.role='partner'
     GROUP BY u.id
     ORDER BY u.created_at DESC`
  );
  res.json(rows);
};

exports.createPartner = async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const rawPassword = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  let generatedPassword = null;
  let password = rawPassword;
  if (!password) {
    password = crypto.randomBytes(9).toString('base64url');
    generatedPassword = password;
  }
  if (!name || !isEmail(email)) throw new HttpError(400, 'Name and a valid email are required.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');
  const accountStatus = req.body?.status === 'approved' ? 'approved' : 'pending';
  if (req.body?.status && !['approved', 'pending'].includes(req.body.status)) {
    throw new HttpError(400, 'Partner status must be approved or pending.');
  }
  if (req.body?.hotelStatus && !['approved', 'pending'].includes(req.body.hotelStatus)) {
    throw new HttpError(400, 'Hotel status must be approved or pending.');
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('app.allow_partner_approved', $1, true)", [accountStatus === 'approved' ? 'true' : 'false']);
    const { rows: [user] } = await client.query(
      `INSERT INTO users (name,email,password_hash,role,status) VALUES ($1,$2,$3,'partner',$4)
       RETURNING id,name,email,role,status,created_at AS "createdAt"`,
      [name, email, passwordHash, accountStatus]
    );
    let hotel = null;
    if (req.body?.hotelName && req.body?.provinceId) {
      const hotelStatus = req.body.hotelStatus === 'approved' ? 'approved' : accountStatus;
      const id = `h-partner-${user.id}-${Date.now()}`;
      const { rows: [savedHotel] } = await client.query(
        `INSERT INTO hotels (id,province_id,name,description,star_rating,price_from,emoji,address,phone,partner_id,status)
         VALUES ($1,$2,$3,$4,3,0,'🏨',$5,'',$6,$7)
         RETURNING id,province_id AS "provinceId",name,description,address,status,partner_id AS "partnerId"`,
        [id, req.body.provinceId, String(req.body.hotelName).trim(), String(req.body.description || '').trim(), String(req.body.address || '').trim(), user.id, hotelStatus]
      );
      hotel = savedHotel;
    }
    await client.query('COMMIT');
    const payload = { user, hotel };
    if (generatedPassword) payload.temporaryPassword = generatedPassword;
    res.status(201).json(payload);
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
};

exports.updatePartnerStatus = async (req, res) => {
  const status = req.body?.status;
  if (!['pending', 'approved', 'rejected', 'suspended'].includes(status)) {
    throw new HttpError(400, 'Partner status must be pending, approved, rejected, or suspended.');
  }
  const { rows: [user] } = await pool.query(
    `UPDATE users SET status=$2 WHERE id=$1 AND role='partner'
     RETURNING id,name,email,role,status,created_at AS "createdAt"`,
    [req.params.id, status]
  );
  if (!user) throw new HttpError(404, 'Partner not found.');
  res.json(user);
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
