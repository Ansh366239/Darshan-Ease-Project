
const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBookings,
  cancelBooking,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleWare');

router.route('/').post(protect, createBooking).get(protect, authorize('admin', 'organizer'), getBookings);
router.route('/mybookings').get(protect, getMyBookings);
router.route('/:id/cancel').put(protect, cancelBooking);

module.exports = router;
