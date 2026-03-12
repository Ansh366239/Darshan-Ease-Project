const asyncHandler = require('express-async-handler');
const Slot = require('../models/Slot');
const Temple = require('../models/Temple');

// @desc    Get all slots for a temple
// @route   GET /api/temples/:templeId/slots
// @access  Public
const getSlots = asyncHandler(async (req, res) => {
  const slots = await Slot.find({ temple: req.params.templeId });
  res.status(200).json(slots);
});

// @desc    Create a slot
// @route   POST /api/temples/:templeId/slots
// @access  Private/Organizer,Admin
const createSlot = asyncHandler(async (req, res) => {
  const { date, startTime, endTime, totalCapacity } = req.body;

  if (!date || !startTime || !endTime || !totalCapacity) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  const temple = await Temple.findById(req.params.templeId);

  if (!temple) {
    res.status(404);
    throw new Error('Temple not found');
  }

  // Check user authorization
  if (temple.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  const slot = await Slot.create({
    temple: req.params.templeId,
    date,
    startTime,
    endTime,
    totalCapacity,
    availableSeats: totalCapacity,
  });

  res.status(201).json(slot);
});

// @desc    Update a slot
// @route   PUT /api/slots/:id
// @access  Private/Organizer,Admin
const updateSlot = asyncHandler(async (req, res) => {
  const slot = await Slot.findById(req.params.id);

  if (!slot) {
    res.status(404);
    throw new Error('Slot not found');
  }

  const temple = await Temple.findById(slot.temple);

  if (temple.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedSlot = await Slot.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedSlot);
});

// @desc    Delete a slot
// @route   DELETE /api/slots/:id
// @access  Private/Organizer,Admin
const deleteSlot = asyncHandler(async (req, res) => {
  const slot = await Slot.findById(req.params.id);

  if (!slot) {
    res.status(404);
    throw new Error('Slot not found');
  }

  const temple = await Temple.findById(slot.temple);

  if (temple.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  await slot.deleteOne();

  res.status(200).json({ id: req.params.id });
});

module.exports = {
  getSlots,
  createSlot,
  updateSlot,
  deleteSlot,
};