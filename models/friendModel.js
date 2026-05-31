class FriendModel {
  constructor(db) {
    this.db = db;
  }

  async requestFriend(userId, friendId) {
    const sql = 'INSERT INTO friends (user_id, friend_id, status) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await this.db.query(sql, [userId, friendId, 'pending']);
    return rows[0];
  }

  async respondToRequest(requestId, userId, status) {
    const sql = 'UPDATE friends SET status = $1 WHERE id = $2 AND friend_id = $3 RETURNING *';
    const { rows } = await this.db.query(sql, [status, requestId, userId]);
    return rows[0];
  }

  async getFriendList(userId) {
    const sql = `SELECT f.*, u.username AS friend_username, u.avatar_initials
      FROM friends f
      JOIN users u ON u.id = CASE WHEN f.user_id = $1 THEN f.friend_id ELSE f.user_id END
      WHERE f.user_id = $1 OR f.friend_id = $1`;
    const { rows } = await this.db.query(sql, [userId]);
    return rows;
  }
}

module.exports = FriendModel;
