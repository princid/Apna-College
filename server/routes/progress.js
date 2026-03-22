const express = require('express');
const router = express.Router();
const { getProgress, updateProgress } = require('../controllers/progressController');
const auth = require('../middleware/auth');

// Both routes need authentication
router.get('/', auth, getProgress);
router.post('/update', auth, updateProgress);

module.exports = router;
