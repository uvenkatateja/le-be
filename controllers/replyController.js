const Reply = require('../models/Reply');

exports.createReply = async (req, res) => {
  try {
    const { content } = req.body;
    const postId = req.params.id;
    const userId = req.auth?.userId || 'anonymous';
    const userName = req.auth?.userName || 'Anonymous';
    
    const reply = await Reply.create({ postId, content, userId, userName });
    
    // Emit to specific room and globally
    req.io.to(`post-${postId}`).emit('new-reply', { ...reply, post_id: postId });
    req.io.emit('new-reply', { ...reply, post_id: postId });
    
    res.status(201).json(reply);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
