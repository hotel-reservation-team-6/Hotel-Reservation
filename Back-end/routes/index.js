const { Router } = require('express');
const { asyncHandler: wrap } = require('../utils/errors');
const data = require('../controllers/dataController');
const bookings = require('../controllers/bookingController');
const rooms = require('../controllers/roomController');
const reviews = require('../controllers/reviewController');
const pool = require('../config/db');

const router = Router();

router.get('/health', wrap(async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok' });
}));

router.get('/data', wrap(data.getAll));

router.get('/bookings', wrap(bookings.list));
router.post('/bookings', wrap(bookings.create));
router.patch('/bookings/:id', wrap(bookings.update));

router.post('/rooms', wrap(rooms.create));
router.put('/rooms/:id', wrap(rooms.update));
router.delete('/rooms/:id', wrap(rooms.remove));

router.post('/reviews', wrap(reviews.create));

module.exports = router;
