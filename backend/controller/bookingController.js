const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const { v4: uuidv4 } = require('uuid');

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { templeId, slotId, numberOfDevotees } = req.body;

  if (!templeId || !slotId || !numberOfDevotees) {
    res.status(400);
    throw new Error('Please provide all details');
  }

  const slot = await Slot.findById(slotId);

  if (!slot) {
    res.status(404);
    throw new Error('Slot not found');
  }

  if (slot.availableSeats < numberOfDevotees) {
    res.status(400);
    throw new Error('Not enough seats available');
  }

  // Generate Booking ID
  const bookingId = `BK-${uuidv4().substring(0, 8).toUpperCase()}`;

  // Create booking
  const booking = await Booking.create({
    user: req.user.id,
    temple: templeId,
    slot: slotId,
    numberOfDevotees,
    bookingId,
  });

  // Decrement available seats
  slot.availableSeats -= numberOfDevotees;
  await slot.save();

  res.status(201).json(booking);
});

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate('temple', 'name location')
    .populate('slot', 'date startTime endTime');

  res.status(200).json(bookings);
});

// @desc    Get all bookings (Admin/Organizer)
// @route   GET /api/bookings
// @access  Private/Organizer,Admin
const getBookings = asyncHandler(async (req, res) => {
  // If organizer, only return bookings for their temples
  // Normally we would query temples they own and get those bookings
  let query = {};
  if (req.user.role === 'organizer') {
      const Temple = require('../models/Temple');
      const temples = await Temple.find({ organizer: req.user.id });
      const templeIds = temples.map(t => t._id);
      query = { temple: { $in: templeIds } };
  }

  const bookings = await Booking.find(query)
    .populate('user', 'name email')
    .populate('temple', 'name location')
    .populate('slot', 'date startTime endTime');

  res.status(200).json(bookings);
});

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  // Check if user owns the booking
  if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('Not authorized to cancel this booking');
  }

  if (booking.status === 'Cancelled') {
    res.status(400);
    throw new Error('Booking is already cancelled');
  }

  // Restore available seats in the slot
  const slot = await Slot.findById(booking.slot);
  if (slot) {
    slot.availableSeats += booking.numberOfDevotees;
    await slot.save();
  }

  booking.status = 'Cancelled';
  await booking.save();

  res.status(200).json(booking);
});

module.exports = {
  createBooking,
  getMyBookings,
  getBookings,
  cancelBooking,
};