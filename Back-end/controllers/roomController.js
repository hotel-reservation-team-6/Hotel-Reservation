const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const TYPES = ['Single', 'Double', 'Deluxe', 'Suite', 'Family'];
const SELECT = `SELECT id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price,
                       capacity, icon, amenities, total_units AS "totalUnits" FROM rooms`;

function clean(b) {
  const room = {
    hotelId: String(b.hotelId || ''),
    name: String(b.name || '').trim(),
    type: b.type,
    price: Number(b.price),
    capacity: Number(b.capacity),
    icon: String(b.icon || '').trim() || '🛏️',
    amenities: Array.isArray(b.amenities) ? b.amenities.map(a => String(a).trim()).filter(Boolean).slice(0, 20) : [],
    totalUnits: Number(b.totalUnits || 1)
  };
  const errors = [];
  if (!room.hotelId) errors.push('Hotel is required.');
  if (!room.name || room.name.length > 80) errors.push('Room name is required (max 80 characters).');
  if (!TYPES.includes(room.type)) errors.push('Room type is not valid.');
  if (!Number.isInteger(room.price) || room.price < 1) errors.push('Price must be a whole number of at least 1.');
  if (!Number.isInteger(room.capacity) || room.capacity < 1 || room.capacity > 8) errors.push('Capacity must be 1 to 8.');
  if (!Number.isInteger(room.totalUnits) || room.totalUnits < 1 || room.totalUnits > 20) errors.push('Total units must be 1 to 20.');
  if (errors.length) throw new HttpError(400, errors.join(' '));
  return room;
}

async function provinceOf(hotelId) {
  const { rows: [hotel] } = await pool.query('SELECT province_id FROM hotels WHERE id = $1', [hotelId]);
  if (!hotel) throw new HttpError(400, 'Hotel not found.');
  return hotel.province_id;
}

// POST /api/rooms
exports.create = async (req, res) => {
  const room = clean(req.body || {});
  const provinceId = await provinceOf(room.hotelId);
  const id = /^[\w-]{1,40}$/.test(req.body.id || '') ? req.body.id : `r${Date.now()}`;
  const { rows: [saved] } = await pool.query(
    `INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price, capacity, icon,
               amenities, total_units AS "totalUnits"`,
    [id, room.hotelId, provinceId, room.name, room.type, room.price, room.capacity, room.icon, room.amenities, room.totalUnits]
  );
  res.status(201).json(saved);
};

// PUT /api/rooms/:id
exports.update = async (req, res) => {
  const room = clean(req.body || {});
  const provinceId = await provinceOf(room.hotelId);
  const { rows: [saved] } = await pool.query(
    `UPDATE rooms SET hotel_id=$2, province_id=$3, name=$4, type=$5, price=$6, capacity=$7, icon=$8,
                      amenities=$9, total_units=$10
     WHERE id = $1
     RETURNING id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price, capacity, icon,
               amenities, total_units AS "totalUnits"`,
    [req.params.id, room.hotelId, provinceId, room.name, room.type, room.price, room.capacity, room.icon, room.amenities, room.totalUnits]
  );
  if (!saved) throw new HttpError(404, 'Room not found.');
  res.json(saved);
};

// DELETE /api/rooms/:id   (existing bookings keep their own snapshot of the room)
exports.remove = async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM rooms WHERE id = $1', [req.params.id]);
  if (!rowCount) throw new HttpError(404, 'Room not found.');
  res.status(204).end();
};

exports.SELECT = SELECT;
