const express = require('express');
const router = express.Router();
const { getTopics, getProblemsByTopic } = require('../controllers/topicController');

router.get('/', getTopics);
router.get('/:topicId/problems', getProblemsByTopic);

module.exports = router;
