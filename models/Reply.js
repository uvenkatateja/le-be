const pool = require('../config/db');

class Reply {
  static async create({ postId, content, userId, userName }) {
    const result = await pool.query(
      'INSERT INTO replies (post_id, content, user_id, user_name) VALUES ($1, $2, $3, $4) RETURNING *',
      [postId, content, userId, userName]
    );
    return result.rows[0];
  }

  static async findByPostId(postId) {
    const result = await pool.query(
      'SELECT * FROM replies WHERE post_id = $1 ORDER BY created_at ASC',
      [postId]
    );
    return result.rows;
  }
}

module.exports = Reply;
