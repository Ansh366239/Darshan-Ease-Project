const asyncHandler = require('express-async-handler');
const Temple = require('../models/Temple');

// @desc    Get all temples
// @route   GET /api/temples
// @access  Public
const getTemples = asyncHandler(async (req, res) => {
  const temples = await Temple.find().populate('organizer', 'name email');
  res.status(200).json(temples);
});

// @desc    Get single temple
// @route   GET /api/temples/:id
// @access  Public
const getTemple = asyncHandler(async (req, res) => {
  const temple = await Temple.findById(req.params.id).populate('organizer', 'name email');

  if (!temple) {
    res.status(404);
    throw new Error('Temple not found');
  }

  res.status(200).json(temple);
});

// @desc    Create temple
// @route   POST /api/temples
// @access  Private/Organizer,Admin
const createTemple = asyncHandler(async (req, res) => {
  const { name, location, description, amenities } = req.body;

  if (!name || !location || !description) {
    res.status(400);
    throw new Error('Please add all required fields');
  }

  const temple = await Temple.create({
    name,
    location,
    description,
    amenities: amenities || [],
    organizer: req.user.id,
  });

  res.status(201).json(temple);
});

// @desc    Update temple
// @route   PUT /api/temples/:id
// @access  Private/Organizer,Admin
const updateTemple = asyncHandler(async (req, res) => {
  const temple = await Temple.findById(req.params.id);

  if (!temple) {
    res.status(404);
    throw new Error('Temple not found');
  }

  // Check if user is organizer or admin
  if (temple.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  const updatedTemple = await Temple.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedTemple);
});

// @desc    Delete temple
// @route   DELETE /api/temples/:id
// @access  Private/Organizer,Admin
const deleteTemple = asyncHandler(async (req, res) => {
  const temple = await Temple.findById(req.params.id);

  if (!temple) {
    res.status(404);
    throw new Error('Temple not found');
  }

  if (temple.organizer.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized');
  }

  await temple.deleteOne();

  res.status(200).json({ id: req.params.id });
});

module.exports = {
  getTemples,
  getTemple,
  createTemple,
  updateTemple,
  deleteTemple,
};