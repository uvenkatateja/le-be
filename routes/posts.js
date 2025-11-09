const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const replyController = require('../controllers/replyController');

router.post('/', postController.createPost);
router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.post('/:id/upvote', postController.upvotePost);
router.get('/:id/vote-status', postController.checkVote);
router.post('/:id/reply', replyController.createReply);
router.patch('/:id/answered', postController.markAnswered);

module.exports = router;
