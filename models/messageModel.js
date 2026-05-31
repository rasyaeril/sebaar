class MessageModel {
  constructor(db) {
    this.db = db;
  }

  async sendMessage({ senderId, receiverId, text, mediaUrl }) {
    const sql = `INSERT INTO messages (sender_id, receiver_id, text, media_url)
      VALUES ($1, $2, $3, $4) RETURNING *`;
    const { rows } = await this.db.query(sql, [senderId, receiverId, text, mediaUrl || null]);
    return rows[0];
  }

  async getConversation(userId, friendId) {
    const sql = `SELECT m.*, u1.username AS sender_username, u2.username AS receiver_username
      FROM messages m
      JOIN users u1 ON m.sender_id = u1.id
      JOIN users u2 ON m.receiver_id = u2.id
      WHERE (sender_id = $1 AND receiver_id = $2) OR (sender_id = $2 AND receiver_id = $1)
      ORDER BY sent_at ASC`;
    const { rows } = await this.db.query(sql, [userId, friendId]);
    return rows;
  }

  async getConversations(userId) {
    const sql = `SELECT DISTINCT ON (peer_id)
        peer_id,
        peer_username,
        text,
        media_url,
        is_read,
        sent_at,
        sender_id
      FROM (
        SELECT
          CASE WHEN sender_id = $1 THEN receiver_id ELSE sender_id END AS peer_id,
          CASE WHEN sender_id = $1 THEN u2.username ELSE u1.username END AS peer_username,
          text,
          media_url,
          is_read,
          sent_at,
          sender_id
        FROM messages m
        JOIN users u1 ON m.sender_id = u1.id
        JOIN users u2 ON m.receiver_id = u2.id
        WHERE sender_id = $1 OR receiver_id = $1
        ORDER BY sent_at DESC
      ) sub
      ORDER BY peer_id, sent_at DESC`;
    const { rows } = await this.db.query(sql, [userId]);
    return rows;
  }

  async markRead(messageIds) {
    const sql = `UPDATE messages SET is_read = true, read_at = NOW() WHERE id = ANY($1::int[])`;
    await this.db.query(sql, [messageIds]);
  }
}

module.exports = MessageModel;
