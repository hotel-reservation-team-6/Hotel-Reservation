const { Router } = require('express');
const { asyncHandler: wrap } = require('../utils/errors');
const data = require('../controllers/dataController');
const bookings = require('../controllers/bookingController');
const rooms = require('../controllers/roomController');
const reviews = require('../controllers/reviewController');
const auth = require('../controllers/authController');
const admin = require('../controllers/adminController');
const partner = require('../controllers/partnerController');
const { requireAuth, requireRole } = require('../middleware/auth');
const pool = require('../config/db');

const router = Router();

router.get('/health', wrap(async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok' });
}));

router.get('/data', wrap(data.getAll));

router.post('/auth/register', wrap(auth.register));
router.post('/auth/login', wrap(auth.login));

router.get('/admin/partners', requireAuth, requireRole('admin'), wrap(admin.listPartners));
router.post('/admin/partners', requireAuth, requireRole('admin'), wrap(admin.createPartner));
router.patch('/admin/partners/:id/status', requireAuth, requireRole('admin'), wrap(admin.updatePartnerStatus));
router.patch('/admin/hotels/:id/status', requireAuth, requireRole('admin'), wrap(admin.updateHotelStatus));

router.get('/partner/hotels', requireAuth, requireRole('partner'), wrap(partner.listHotels));
router.post('/partner/hotels', requireAuth, requireRole('partner'), wrap(partner.createHotel));
router.post('/partner/rooms', requireAuth, requireRole('partner'), wrap(partner.createRoom));
router.put('/partner/rooms/:id', requireAuth, requireRole('partner'), wrap(partner.updateRoom));
router.delete('/partner/rooms/:id', requireAuth, requireRole('partner'), wrap(partner.deleteRoom));
router.get('/partner/bookings', requireAuth, requireRole('partner'), wrap(partner.listBookings));
router.patch('/partner/password', requireAuth, requireRole('partner'), wrap(auth.changePartnerPassword));

router.get('/bookings', wrap(bookings.list));
router.post('/bookings', wrap(bookings.create));
router.patch('/bookings/:id', wrap(bookings.update));

router.post('/rooms', requireAuth, requireRole('admin'), wrap(rooms.create));
router.put('/rooms/:id', requireAuth, requireRole('admin'), wrap(rooms.update));
router.delete('/rooms/:id', requireAuth, requireRole('admin'), wrap(rooms.remove));

router.post('/reviews', wrap(reviews.create));

module.exports = router;
