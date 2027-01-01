const pool = require('../config/db');
const { HttpError } = require('../utils/errors');
const { timingSafeEqual } = require('crypto');
const KHR_RATE = 4050;
const MINIMUM_DEPOSIT_RATE = 0.2;

// Column list shared with dataController (camelCase names match the front-end)
const SELECT = `
  SELECT id, booking_code AS "bookingCode", room_id AS "roomId", room_name AS "roomName",
         room_number AS "roomNumber",
         room_type AS "roomType", hotel_id AS "hotelId", hotel_name AS "hotelName",
         province_id AS "provinceId", province_name AS "provinceName", icon, rate,
         guest_name AS "guestName", email, phone,
         to_char(check_in, 'YYYY-MM-DD') AS "checkIn",
         to_char(check_out, 'YYYY-MM-DD') AS "checkOut",
         guests, request, nights, total, status, created_at AS "createdAt",
         payment_amount AS "paymentAmount", payment_currency AS "paymentCurrency",
         payment_reference AS "paymentReference"
  FROM bookings`;
exports.SELECT = SELECT;

/* ---------- helpers ---------- */
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());
const isPhone = v => {
  const s = String(v || '').trim();
  const digits = s.replace(/\D/g, '');
  return /^\+?[\d\s\-()]+$/.test(s) && digits.length >= 7 && digits.length <= 15;
};
const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));
const nightsBetween = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
const minimumPaymentAmount = (total, currency) => {
  const totalCents = Math.round(Number(total) * 100);
  return currency === 'KHR'
    ? Math.ceil(totalCents * MINIMUM_DEPOSIT_RATE * KHR_RATE / 100)
    : Math.ceil(totalCents * MINIMUM_DEPOSIT_RATE) / 100;
};

// Lenient "not in the past" check: Cambodia is UTC+7, so allow yesterday (UTC) to avoid timezone errors.
const earliestCheckIn = () => new Date(Date.now() - 86400000).toISOString().slice(0, 10);

const rand4 = () => String(Math.floor(1000 + Math.random() * 9000));

async function uniqueValue(client, column, candidate, pattern, make) {
  let value = candidate && pattern.test(candidate) ? candidate : make();
  for (let i = 0; i < 20; i++) {
    const { rowCount } = await client.query(`SELECT 1 FROM bookings WHERE ${column} = $1`, [value]);
    if (!rowCount) return value;
    value = make();
  }
  throw new HttpError(500, 'Could not generate a booking code.');
}

async function hasConflict(client, roomId, checkIn, checkOut, ignoreId = null) {
  const { rowCount } = await client.query(
    `SELECT 1 FROM bookings
     WHERE room_id = $1 AND status IN ('confirmed', 'pending_payment')
       AND ($4::text IS NULL OR id <> $4)
       AND check_in < $3::date AND $2::date < check_out
     LIMIT 1`,
    [roomId, checkIn, checkOut, ignoreId]
  );
  return rowCount > 0;
}

async function inTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

/* ---------- handlers ---------- */

// GET /api/bookings            -> all bookings (admin panel)
// GET /api/bookings?email=a@b  -> one guest's bookings
exports.list = async (req, res) => {
  const email = String(req.query.email || '').trim().toLowerCase();
  const { rows } = email
    ? await pool.query(`${SELECT} WHERE email = $1 ORDER BY check_in`, [email])
    : await pool.query(`${SELECT} ORDER BY created_at`);
  res.json(rows);
};

// POST /api/bookings
exports.create = async (req, res) => {
  const b = req.body || {};
  const errors = [];
  const guests = Number(b.guests);
  const name = String(b.guestName || b.name || '').trim();
  const email = String(b.email || '').trim().toLowerCase();
  const phone = String(b.phone || '').trim();
  // The current booking form uses pay-at-hotel. Payment deposits are optional
  // until the UI provides a verified deposit flow.
  const paymentAmount = b.paymentAmount === undefined ? 0 : Number(b.paymentAmount);
  const paymentCurrency = String(b.paymentCurrency || 'USD').toUpperCase();
  const paymentReference = String(b.paymentReference || '').trim();

  if (!b.roomId) errors.push('Please choose a room.');
  if (name.length < 3) errors.push('Full name must be at least 3 characters.');
  if (!isEmail(email)) errors.push('Email is not valid.');
  if (!isPhone(phone)) errors.push('Phone number is not valid.');
  if (!isDate(b.checkIn)) errors.push('Check-in date is not valid.');
  else if (b.checkIn < earliestCheckIn()) errors.push('Check-in date cannot be in the past.');
  if (!isDate(b.checkOut)) errors.push('Check-out date is not valid.');
  else if (isDate(b.checkIn) && b.checkOut <= b.checkIn) errors.push('Check-out must be after check-in.');
  if (!Number.isInteger(guests) || guests < 1) errors.push('Guests must be at least 1.');
  if (!Number.isFinite(paymentAmount) || paymentAmount < 0) errors.push('Payment amount cannot be negative.');
  if (!['USD', 'KHR'].includes(paymentCurrency)) errors.push('Payment currency must be USD or KHR.');
  if (paymentCurrency === 'KHR' && !Number.isInteger(paymentAmount)) errors.push('KHR payment amount must be a whole number.');
  if (paymentReference && (paymentReference.length < 4 || paymentReference.length > 100)) errors.push('ABA transaction reference must be 4 to 100 characters.');
  if (errors.length) throw new HttpError(400, errors.join(' '));

  const booking = await inTransaction(async client => {
    // Lock the room row so two people cannot book the same dates at the same time
    const { rows: [room] } = await client.query(
      `SELECT r.id, r.name, r.room_number, r.type, r.price, r.capacity,
              h.id AS hotel_id, h.name AS hotel_name, h.emoji AS hotel_emoji, h.status AS hotel_status,
              p.id AS province_id, p.name_en AS province_name
       FROM rooms r
       JOIN hotels h ON h.id = r.hotel_id
       JOIN provinces p ON p.id = r.province_id
       WHERE r.id = $1 AND r.available=true
       FOR UPDATE OF r`,
      [b.roomId]
    );
    if (!room) throw new HttpError(404, 'Room not found.');
    if (room.hotel_status !== 'approved') throw new HttpError(400, 'This hotel is not available for booking.');
    if (guests > room.capacity) throw new HttpError(400, `${room.name} sleeps up to ${room.capacity} guests.`);
    if (await hasConflict(client, room.id, b.checkIn, b.checkOut)) {
      throw new HttpError(409, 'This room is already booked for the selected dates.');
    }

    const year = new Date().getFullYear();
    const id = await uniqueValue(client, 'id', b.id, /^BK-\d{4}-\d{4}$/, () => `BK-${year}-${rand4()}`);
    const code = await uniqueValue(client, 'booking_code', b.bookingCode, /^KH-\d{4}-\d{4}$/, () => `KH-${year}-${rand4()}`);

    // Price, nights and total are always calculated on the server
    const nights = nightsBetween(b.checkIn, b.checkOut);
    const total = nights * room.price;
    if (paymentReference) {
      const minimumPayment = minimumPaymentAmount(total, paymentCurrency);
      const maximumPayment = paymentCurrency === 'KHR' ? total * KHR_RATE : total;
      if (paymentAmount < minimumPayment || paymentAmount > maximumPayment) {
        throw new HttpError(400, 'Payment must be at least 20% and no more than the booking total.');
      }
    }
    // Only check for duplicates when a reference was given (pay-at-hotel has none)
    if (paymentReference) {
      const { rowCount: duplicateReference } = await client.query(
        `SELECT 1 FROM bookings WHERE payment_reference = $1 LIMIT 1`,
        [paymentReference]
      );
      if (duplicateReference) throw new HttpError(409, 'This payment reference has already been submitted.');
    }
    await client.query(
      `INSERT INTO bookings
        (id, booking_code, room_id, hotel_id, province_id, room_name, room_number, room_type, hotel_name, province_name,
         icon, rate, guest_name, email, phone, check_in, check_out, guests, request, nights, total,
         payment_amount, payment_currency, payment_reference, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,'confirmed')`,
      [id, code, room.id, room.hotel_id, room.province_id, room.name, room.room_number, room.type, room.hotel_name,
       room.province_name, room.hotel_emoji, room.price, name, email, phone, b.checkIn, b.checkOut,
       guests, String(b.request || '').trim().slice(0, 500), nights, total, paymentAmount, paymentCurrency, paymentReference]
    );
    const { rows: [saved] } = await client.query(`${SELECT} WHERE id = $1`, [id]);
    return saved;
  });

  res.status(201).json(booking);
};

// PATCH /api/bookings/:id
//   { status: 'cancelled' }                         -> cancel
//   { status: 'confirmed' }                         -> Admin verifies the recorded deposit
//   { checkIn, checkOut, guests, request }          -> edit dates / guests / request
exports.update = async (req, res) => {
  const b = req.body || {};
  if (b.status === 'confirmed') {
    const expectedKey = process.env.ADMIN_PAYMENT_KEY;
    if (!expectedKey) throw new HttpError(503, 'Payment verification is not configured on the server.');
    const suppliedKey = String(req.get('X-Admin-Payment-Key') || '');
    const expectedBytes = Buffer.from(expectedKey);
    const suppliedBytes = Buffer.from(suppliedKey);
    if (expectedBytes.length !== suppliedBytes.length || !timingSafeEqual(expectedBytes, suppliedBytes)) {
      throw new HttpError(403, 'Admin payment verification key is invalid.');
    }
  }

  const booking = await inTransaction(async client => {
    const { rows: [cur] } = await client.query(
      `SELECT *, to_char(check_in, 'YYYY-MM-DD') AS ci, to_char(check_out, 'YYYY-MM-DD') AS co
       FROM bookings WHERE id = $1 FOR UPDATE`,
      [req.params.id]
    );
    if (!cur) throw new HttpError(404, 'Booking not found.');

    if (b.status === 'cancelled') {
      await client.query(`UPDATE bookings SET status = 'cancelled' WHERE id = $1`, [cur.id]);
    } else if (b.status === 'confirmed') {
      if (cur.status !== 'pending_payment') throw new HttpError(409, 'Only a pending payment can be confirmed.');
      const paidAmount = Number(cur.payment_amount);
      const minimumPayment = minimumPaymentAmount(cur.total, cur.payment_currency);
      if (!cur.payment_reference || paidAmount < minimumPayment) {
        throw new HttpError(409, 'The minimum deposit has not been recorded.');
      }
      if (cur.room_id && await hasConflict(client, cur.room_id, cur.ci, cur.co, cur.id)) {
        throw new HttpError(409, 'This room is no longer available for those dates.');
      }
      await client.query(`UPDATE bookings SET status = 'confirmed' WHERE id = $1`, [cur.id]);
    } else {
      if (cur.status !== 'confirmed') throw new HttpError(409, 'Only confirmed bookings can be edited.');

      const checkIn = b.checkIn ?? cur.ci;
      const checkOut = b.checkOut ?? cur.co;
      const guests = b.guests === undefined ? cur.guests : Number(b.guests);
      const request = b.request === undefined ? cur.request : String(b.request).trim().slice(0, 500);

      if (!isDate(checkIn) || !isDate(checkOut)) throw new HttpError(400, 'Dates are not valid.');
      if (checkOut <= checkIn) throw new HttpError(400, 'Check-out must be after check-in.');
      if (checkIn !== cur.ci && checkIn < earliestCheckIn()) throw new HttpError(400, 'Check-in date cannot be in the past.');
      if (!Number.isInteger(guests) || guests < 1) throw new HttpError(400, 'Guests must be at least 1.');

      if (cur.room_id) {
        const { rows: [room] } = await client.query(`SELECT capacity FROM rooms WHERE id = $1 FOR UPDATE`, [cur.room_id]);
        if (room && guests > room.capacity) throw new HttpError(400, `This room sleeps up to ${room.capacity} guests.`);
        if (await hasConflict(client, cur.room_id, checkIn, checkOut, cur.id)) {
          throw new HttpError(409, 'This room is already booked for the selected dates.');
        }
      }

      const nights = nightsBetween(checkIn, checkOut);
      await client.query(
        `UPDATE bookings SET check_in = $2, check_out = $3, guests = $4, request = $5, nights = $6, total = $7
         WHERE id = $1`,
        [cur.id, checkIn, checkOut, guests, request, nights, nights * cur.rate]
      );
    }

    const { rows: [saved] } = await client.query(`${SELECT} WHERE id = $1`, [cur.id]);
    return saved;
  });

  res.json(booking);
};
