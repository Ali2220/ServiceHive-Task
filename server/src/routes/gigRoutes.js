const express = require('express');
const router = express.Router();
const { getGigs, createGig } = require('../controllers/gigController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getGigs).post(protect, createGig);

module.exports = router;
