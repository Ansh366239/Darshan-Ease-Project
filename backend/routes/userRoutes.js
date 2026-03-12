
const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleWare');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/profile').get(protect, getMe).put(protect, updateProfile);

module.exports = router;
