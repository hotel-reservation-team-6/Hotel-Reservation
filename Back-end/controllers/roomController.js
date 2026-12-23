const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

const TYPES = ['Single', 'Double', 'Deluxe', 'Suite', 'Family'];
const SELECT = `SELECT id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price,
                       capacity, icon, amenities, total_units AS "totalUnits",
                       room_number AS "roomNumber", image_url AS "imageUrl" FROM rooms`;

function clean(b) {
  const room = {
    hotelId: String(b.hotelId || ''),
    name: String(b.name || '').trim(),
    roomNumber: String(b.roomNumber || '').trim(),
    imageUrl: String(b.imageUrl || '').trim(),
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
  if (!/^[\w-]{1,12}$/.test(room.roomNumber)) errors.push('Room number must be 1 to 12 letters, numbers or hyphens.');
  if (room.imageUrl && !/^(https?:\/\/|\/)[^\s]{1,2040}$/i.test(room.imageUrl)) errors.push('Room photo URL must be an HTTP(S) URL or a project-relative path.');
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

async function ensureUniqueRoomNumber(hotelId, roomNumber, ignoreId = null) {
  const { rowCount } = await pool.query(
    `SELECT 1 FROM rooms WHERE hotel_id = $1 AND room_number = $2
     AND ($3::text IS NULL OR id <> $3) LIMIT 1`,
    [hotelId, roomNumber, ignoreId]
  );
  if (rowCount) throw new HttpError(409, 'That room number is already used by this hotel.');
}

// POST /api/rooms
exports.create = async (req, res) => {
  const room = clean(req.body || {});
  const provinceId = await provinceOf(room.hotelId);
  const id = /^[\w-]{1,40}$/.test(req.body.id || '') ? req.body.id : `r${Date.now()}`;
  await ensureUniqueRoomNumber(room.hotelId, room.roomNumber);
  const imageUrl = room.imageUrl || `https://picsum.photos/seed/khmerstay-${encodeURIComponent(id)}/1200/800`;
  const { rows: [saved] } = await pool.query(
    `INSERT INTO rooms (id, hotel_id, province_id, name, type, price, capacity, icon, amenities, total_units, room_number, image_url)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     RETURNING id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price, capacity, icon,
               amenities, total_units AS "totalUnits", room_number AS "roomNumber", image_url AS "imageUrl"`,
    [id, room.hotelId, provinceId, room.name, room.type, room.price, room.capacity, room.icon, room.amenities, room.totalUnits, room.roomNumber, imageUrl]
  );
  res.status(201).json(saved);
};

// PUT /api/rooms/:id
exports.update = async (req, res) => {
  const room = clean(req.body || {});
  const provinceId = await provinceOf(room.hotelId);
  await ensureUniqueRoomNumber(room.hotelId, room.roomNumber, req.params.id);
  const imageUrl = room.imageUrl || `https://picsum.photos/seed/khmerstay-${encodeURIComponent(req.params.id)}/1200/800`;
  const { rows: [saved] } = await pool.query(
    `UPDATE rooms SET hotel_id=$2, province_id=$3, name=$4, type=$5, price=$6, capacity=$7, icon=$8,
                      amenities=$9, total_units=$10, room_number=$11, image_url=$12
     WHERE id = $1
     RETURNING id, hotel_id AS "hotelId", province_id AS "provinceId", name, type, price, capacity, icon,
               amenities, total_units AS "totalUnits", room_number AS "roomNumber", image_url AS "imageUrl"`,
    [req.params.id, room.hotelId, provinceId, room.name, room.type, room.price, room.capacity, room.icon, room.amenities, room.totalUnits, room.roomNumber, imageUrl]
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
