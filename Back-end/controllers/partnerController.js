const pool = require('../config/db');
const { HttpError } = require('../utils/errors');

async function partnerHotel(client, hotelId, partnerId) {
  const { rows: [hotel] } = await client.query(
    'SELECT id,province_id FROM hotels WHERE id=$1 AND partner_id=$2',
    [hotelId, partnerId]
  );
  if (!hotel) throw new HttpError(404, 'Hotel not found for this partner.');
  return hotel;
}

exports.listHotels = async (req, res) => {
  const { rows } = await pool.query(
    `SELECT id,province_id AS "provinceId",name,description,star_rating AS "starRating",price_from AS "priceFrom",
            emoji,address,phone,status,partner_id AS "partnerId" FROM hotels WHERE partner_id=$1 ORDER BY seq`,
    [req.user.id]
  );
  res.json(rows);
};

exports.createHotel = async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const provinceId = String(req.body?.provinceId || '');
  if (!name || !provinceId) throw new HttpError(400, 'Hotel name and province are required.');
  const id = `h-partner-${req.user.id}-${Date.now()}`;
  const { rows: [hotel] } = await pool.query(
    `INSERT INTO hotels (id,province_id,name,description,star_rating,price_from,emoji,address,phone,partner_id,status)
     VALUES ($1,$2,$3,$4,3,0,'🏨',$5,'',$6,'pending')
     RETURNING id,province_id AS "provinceId",name,description,address,status,partner_id AS "partnerId"`,
    [id, provinceId, name, String(req.body.description || '').trim(), String(req.body.address || '').trim(), req.user.id]
  );
  res.status(201).json(hotel);
};

exports.createRoom = async (req, res) => {
  const hotelId = String(req.body?.hotelId || '');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const hotel = await partnerHotel(client, hotelId, req.user.id);
    const roomNumber = String(req.body.roomNumber || '').trim();
    const name = String(req.body.name || '').trim();
    const price = Number(req.body.price);
    const capacity = Number(req.body.capacity);
    if (!roomNumber || !name || !Number.isInteger(price) || price < 1 || !Number.isInteger(capacity) || capacity < 1) {
      throw new HttpError(400, 'Room number, name, price, and capacity are required.');
    }
    const id = `r-partner-${req.user.id}-${Date.now()}`;
    const { rows: [room] } = await client.query(
      `INSERT INTO rooms (id,hotel_id,province_id,name,type,price,capacity,icon,amenities,total_units,room_number,image_url,available)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'🛏️','{}',1,$8,'',$9)
       RETURNING id,hotel_id AS "hotelId",province_id AS "provinceId",name,type,price,capacity,room_number AS "roomNumber",available`,
      [id, hotelId, hotel.province_id, name, req.body.type || 'Double', price, capacity, roomNumber, req.body.available !== false]
    );
    await client.query('COMMIT');
    res.status(201).json(room);
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
};

exports.updateRoom = async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: [owned] } = await client.query(
      `SELECT r.id FROM rooms r JOIN hotels h ON h.id=r.hotel_id WHERE r.id=$1 AND h.partner_id=$2`,
      [req.params.id, req.user.id]
    );
    if (!owned) throw new HttpError(404, 'Room not found for this partner.');
    const name = String(req.body.name || '').trim();
    const price = Number(req.body.price);
    const capacity = Number(req.body.capacity);
    const roomNumber = String(req.body.roomNumber || '').trim();
    if (!name || !roomNumber || !Number.isInteger(price) || price < 1 || !Number.isInteger(capacity) || capacity < 1) {
      throw new HttpError(400, 'Room number, name, price, and capacity are required.');
    }
    const { rows: [room] } = await client.query(
      `UPDATE rooms SET name=$2,type=$3,price=$4,capacity=$5,room_number=$6,available=$7 WHERE id=$1
       RETURNING id,hotel_id AS "hotelId",name,type,price,capacity,room_number AS "roomNumber",available`,
      [req.params.id, name, req.body.type || 'Double', price, capacity, roomNumber, req.body.available !== false]
    );
    await client.query('COMMIT');
    res.json(room);
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
};

exports.deleteRoom = async (req, res) => {
  const { rowCount } = await pool.query(
    `DELETE FROM rooms r USING hotels h WHERE r.id=$1 AND r.hotel_id=h.id AND h.partner_id=$2`,
    [req.params.id, req.user.id]
  );
  if (!rowCount) throw new HttpError(404, 'Room not found for this partner.');
  res.status(204).end();
};

exports.listBookings = async (req, res) => {
  const { rows } = await pool.query(
    `${require('./bookingController').SELECT}
     WHERE hotel_id IN (SELECT id FROM hotels WHERE partner_id=$1)
     ORDER BY created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
};
