
const express = require('express');
const router = express.Router({ mergeParams: true }); // Important for getting templeId from parent router
const {
  getSlots,
  createSlot,
  updateSlot,
  deleteSlot,
} = require('../controllers/slotController');
const { protect, authorize } = require('../middleware/authMiddleWare');

router
  .route('/')
  .get(getSlots)
  .post(protect, authorize('organizer', 'admin'), createSlot);

router
  .route('/:id')
  .put(protect, authorize('organizer', 'admin'), updateSlot)
  .delete(protect, authorize('organizer', 'admin'), deleteSlot);

module.exports = router;
