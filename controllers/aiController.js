const geminiService = require('../services/geminiService');
const Post = require('../models/Post');
const Reply = require('../models/Reply');

exports.getSimilarQuestions = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const suggestions = await geminiService.suggestSimilarQuestions(post.title, post.content);
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.summarizeDiscussion = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const replies = await Reply.findByPostId(req.params.id);
    const summary = await geminiService.summarizeDiscussion(post.title, post.content, replies);
    
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.generateAnswer = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const answer = await geminiService.generateAnswer(post.title, post.content);
    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
