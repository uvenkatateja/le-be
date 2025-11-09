const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

router.get('/posts/:id/similar', aiController.getSimilarQuestions);
router.get('/posts/:id/summary', aiController.summarizeDiscussion);
router.get('/posts/:id/answer', aiController.generateAnswer);

module.exports = router;
