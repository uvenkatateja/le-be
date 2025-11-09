const Post = require('../models/Post');
const Reply = require('../models/Reply');

exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.auth?.userId || 'anonymous';
    const userName = req.auth?.userName || 'Anonymous';
    
    const post = await Post.create({ title, content, userId, userName });
    
    req.io.emit('new-post', post);
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const replies = await Reply.findByPostId(req.params.id);
    res.json({ ...post, replies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.upvotePost = async (req, res) => {
  try {
    // Get user ID from session or generate one from IP/fingerprint
    const userId = req.auth?.userId || req.ip || 'anonymous';
    
    const result = await Post.toggleVote(req.params.id, userId);
    if (!result) return res.status(404).json({ error: 'Post not found' });
    
    req.io.emit('post-updated', result.post);
    res.json({ ...result.post, hasVoted: result.voted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.checkVote = async (req, res) => {
  try {
    const userId = req.auth?.userId || req.ip || 'anonymous';
    const hasVoted = await Post.hasUserVoted(req.params.id, userId);
    res.json({ hasVoted });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.markAnswered = async (req, res) => {
  try {
    const post = await Post.markAnswered(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    req.io.emit('post-updated', post);
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
