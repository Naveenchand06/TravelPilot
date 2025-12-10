const express = require('express');
const router = express.Router();
const {
    registerUser,
    loginUser,
    updatePreferences,
    getPreferences,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.route('/preferences').put(protect, updatePreferences).get(protect, getPreferences);

module.exports = router;
