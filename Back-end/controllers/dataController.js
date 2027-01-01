const pool = require('../config/db');

// One call that gives the front-end everything it needs to start.
exports.getAll = async (req, res) => {
  const [provinces, hotels, rooms, bookings, reviews] = await Promise.all([
    pool.query(`SELECT id, name_kh AS "nameKh", name_en AS "nameEn", region, description, emoji
                FROM provinces ORDER BY seq`),
    pool.query(`SELECT id, province_id AS "provinceId", name, description, star_rating AS "starRating",
                       price_from AS "priceFrom", emoji, address,
                       landmark_distance AS "landmarkDistance", latitude, longitude,
                       map_query AS "mapQuery", phone, status
                FROM hotels WHERE status='approved' ORDER BY seq`),
    pool.query(`SELECT r.id, r.hotel_id AS "hotelId", r.province_id AS "provinceId", r.name, r.type, r.price,
                       r.capacity, r.icon, r.amenities, r.total_units AS "totalUnits",
                       r.room_number AS "roomNumber", r.image_url AS "imageUrl", r.available
                FROM rooms r JOIN hotels h ON h.id=r.hotel_id
                WHERE h.status='approved' AND r.available=true ORDER BY r.seq`),
    pool.query(`${require('./bookingController').SELECT} ORDER BY created_at`),
    pool.query(`SELECT id, hotel_id AS "hotelId", name, email, text, rating, breakdown, created_at AS "createdAt"
                FROM reviews ORDER BY seq`)
  ]);

  res.json({
    provinces: provinces.rows,
    hotels: hotels.rows,
    rooms: rooms.rows,
    bookings: bookings.rows,
    reviews: reviews.rows
  });
};
