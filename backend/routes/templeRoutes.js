
const express = require('express');
const router = express.Router();
const {
  getTemples,
  getTemple,
  createTemple,
  updateTemple,
  deleteTemple,
} = require('../controllers/templeController');
const { protect, authorize } = require('../middleware/authMiddleWare');

// Include other resource routers
const slotRouter = require('./slotRoutes');

// Re-route into other resource routers
router.use('/:templeId/slots', slotRouter);

router
  .route('/')
  .get(getTemples)
  .post(protect, authorize('organizer', 'admin'), createTemple);

router
  .route('/:id')
  .get(getTemple)
  .put(protect, authorize('organizer', 'admin'), updateTemple)
  .delete(protect, authorize('organizer', 'admin'), deleteTemple);

module.exports = router;
