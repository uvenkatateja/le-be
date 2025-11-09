const pool = require('../config/db');

class Post {
  static async create({ title, content, userId, userName }) {
    const result = await pool.query(
      'INSERT INTO posts (title, content, user_id, user_name) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, content, userId, userName]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(
      'SELECT * FROM posts ORDER BY votes DESC, created_at DESC'
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async toggleVote(postId, userId) {
    // Check if user already voted
    const voteCheck = await pool.query(
      'SELECT * FROM votes WHERE post_id = $1 AND user_id = $2',
      [postId, userId]
    );

    if (voteCheck.rows.length > 0) {
      // User already voted - remove vote (downvote)
      await pool.query(
        'DELETE FROM votes WHERE post_id = $1 AND user_id = $2',
        [postId, userId]
      );
      const result = await pool.query(
        'UPDATE posts SET votes = votes - 1 WHERE id = $1 RETURNING *',
        [postId]
      );
      return { post: result.rows[0], voted: false };
    } else {
      // User hasn't voted - add vote (upvote)
      await pool.query(
        'INSERT INTO votes (post_id, user_id) VALUES ($1, $2)',
        [postId, userId]
      );
      const result = await pool.query(
        'UPDATE posts SET votes = votes + 1 WHERE id = $1 RETURNING *',
        [postId]
      );
      return { post: result.rows[0], voted: true };
    }
  }

  static async hasUserVoted(postId, userId) {
    const result = await pool.query(
      'SELECT * FROM votes WHERE post_id = $1 AND user_id = $2',
      [postId, userId]
    );
    return result.rows.length > 0;
  }

  static async markAnswered(id) {
    const result = await pool.query(
      'UPDATE posts SET is_answered = true WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Post;
